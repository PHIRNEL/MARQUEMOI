<?php
include 'db.php'; // connexion à la base
include 'phpqrcode/qrlib.php'; // librairie QR code

// Dossier où seront stockés les QR codes
$qrDir = 'qr_codes/';
if(!file_exists($qrDir)) mkdir($qrDir, 0777, true);

// Récupérer tous les utilisateurs
$res = $conn->query("SELECT id, nom, prenom, qr_code FROM fonctionnaires");
if($res->num_rows > 0){
    while($user = $res->fetch_assoc()){
        $qrValue = $user['qr_code']; // valeur unique du QR code
        $fileName = $qrDir . $qrValue . '.png';
        // Générer le QR code
        QRcode::png($qrValue, $fileName, 'L', 6, 2);
        echo "QR code généré pour ".$user['nom']." ".$user['prenom']." : <img src='".$fileName."' width='100'><br>";
    }
} else {
    echo "Aucun utilisateur trouvé.";
}
?>