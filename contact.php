<?php
/**
 * AZHA — traitement du formulaire de contact
 * Fonctionne sur tout hébergement PHP mutualisé (Hostinger, o2switch, OVH, IONOS…).
 *
 * À CONFIGURER : les deux adresses ci-dessous.
 *  - DESTINATAIRE : la boîte où Amandine reçoit les demandes.
 *  - EXPEDITEUR   : une adresse du même domaine que le site (ex. site@azha.fr),
 *                   sinon les messages risquent d'arriver en spam.
 */
const DESTINATAIRE = 'ADRESSE-A-CONFIRMER@exemple.fr'; // adresse pro d'AZHA, à confirmer avec Amandine
const EXPEDITEUR   = 'site@azha.fr';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function repondre(bool $ok, string $message = '', int $code = 200): void {
    http_response_code($code);
    echo json_encode(['ok' => $ok, 'message' => $message], JSON_UNESCAPED_UNICODE);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    repondre(false, 'Méthode non autorisée.', 405);
}

/* --- Anti-spam 1 : champ piège rempli = robot --- */
if (!empty($_POST['site_web'])) {
    repondre(true); // on fait semblant que tout va bien
}

/* --- Anti-spam 2 : formulaire envoyé en moins de 3 secondes = robot --- */
$ts = isset($_POST['ts']) ? (int) $_POST['ts'] : 0;
if ($ts > 0 && (round(microtime(true) * 1000) - $ts) < 3000) {
    repondre(true);
}

/* --- Anti-spam 3 : limite de 5 envois par heure et par adresse IP --- */
$ip = $_SERVER['REMOTE_ADDR'] ?? 'inconnue';
$fichier = sys_get_temp_dir() . '/azha_' . md5($ip);
$envois = is_file($fichier) ? array_filter(
    (array) json_decode((string) file_get_contents($fichier), true),
    fn($t) => $t > time() - 3600
) : [];
if (count($envois) >= 5) {
    repondre(false, 'Trop de demandes envoyées. Merci de réessayer plus tard.', 429);
}

/* --- Nettoyage et validation --- */
function champ(string $nom, int $max): string {
    $v = trim((string) ($_POST[$nom] ?? ''));
    $v = str_replace(["\r", "\0"], '', $v);
    return mb_substr($v, 0, $max);
}

$nom       = champ('nom', 100);
$email     = champ('email', 150);
$telephone = champ('telephone', 30);
$objet     = champ('objet', 60);
$message   = champ('message', 3000);
$accord    = !empty($_POST['consentement']);

$objetsAutorises = ['Conseil en image', 'Colorimétrie', 'Accompagnement vestimentaire', 'Tri du dressing', 'Partenariat',
                    'Personal shopping', 'Atelier', 'Autre demande'];

if (mb_strlen($nom) < 2)                               repondre(false, 'Merci d\'indiquer votre nom et prénom.', 422);
if (!filter_var($email, FILTER_VALIDATE_EMAIL))        repondre(false, 'Merci d\'indiquer une adresse e-mail valide.', 422);
if ($telephone !== '' && !preg_match('/^[0-9 +().-]{6,30}$/', $telephone)) repondre(false, 'Ce numéro de téléphone ne semble pas valide.', 422);
if (!in_array($objet, $objetsAutorises, true))         repondre(false, 'Merci de choisir l\'objet de votre demande.', 422);
if (mb_strlen($message) < 10)                          repondre(false, 'Votre message est un peu court.', 422);
if (!$accord)                                          repondre(false, 'Merci d\'accepter l\'utilisation de vos données.', 422);

// Bloque toute tentative d'injection d'en-têtes
foreach ([$nom, $email] as $v) {
    if (preg_match('/[\n\r]|content-type:|bcc:|cc:/i', $v)) repondre(false, 'Demande invalide.', 422);
}

/* --- Composition de l'e-mail --- */
$sujet = '=?UTF-8?B?' . base64_encode("[Site AZHA] $objet — $nom") . '?=';
$corps = "Nouvelle demande reçue depuis le site AZHA\n"
       . "------------------------------------------\n\n"
       . "Nom : $nom\n"
       . "E-mail : $email\n"
       . "Téléphone : " . ($telephone ?: 'non renseigné') . "\n"
       . "Objet : $objet\n\n"
       . "Message :\n$message\n\n"
       . "------------------------------------------\n"
       . "Envoyé le " . date('d/m/Y à H:i') . "\n"
       . "La personne a accepté le traitement de ses données pour être recontactée.\n";

$entetes = [
    'From: AZHA - Site internet <' . EXPEDITEUR . '>',
    'Reply-To: ' . $nom . ' <' . $email . '>',
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
];

/* --- Mode test en local (XAMPP) : la demande est écrite dans messages-test.log au lieu d'être envoyée --- */
$hote = strtolower(explode(':', $_SERVER['HTTP_HOST'] ?? '')[0]);
if (in_array($hote, ['localhost', '127.0.0.1', '::1'], true)) {
    file_put_contents(__DIR__ . '/messages-test.log', $corps . "\n==========================================\n\n", FILE_APPEND);
    repondre(true, 'Mode test : demande enregistrée dans messages-test.log.');
}

if (@mail(DESTINATAIRE, $sujet, $corps, implode("\r\n", $entetes))) {
    $envois[] = time();
    @file_put_contents($fichier, json_encode(array_values($envois)));
    repondre(true, 'Message envoyé.');
}

repondre(false, 'L\'envoi n\'a pas pu aboutir. Vous pouvez joindre AZHA au 06 29 46 32 89.', 500);
