<?php
header('Content-Type: application/json');
include 'db.php';

$today = date('Y-m-d');
$now = date('H:i:s');

if(isset($_POST['qr_code'])){
    $qr = $_POST['qr_code'];

    // Vérifier utilisateur
    $res = $conn->query("SELECT * FROM fonctionnaires WHERE qr_code='$qr'");
    if($res->num_rows == 0){
        echo json_encode(['success'=>false, 'message'=>'Utilisateur non trouvé']);
        exit;
    }
    $user = $res->fetch_assoc();
    $uid = $user['id'];

    // Gestion de la photo si envoyée
    if(isset($_FILES['photo'])){
        $photoName = $uid.'_'.time().'.jpg';
        move_uploaded_file($_FILES['photo']['tmp_name'], 'images/'.$photoName);
        $conn->query("UPDATE fonctionnaires SET photo='$photoName' WHERE id=$uid");
    } else {
        $photoName = $user['photo'];
    }

    // Vérifier présence du jour
    $res2 = $conn->query("SELECT * FROM presence WHERE utilisateur_id=$uid AND date_jour='$today'");
    if($res2->num_rows == 0){
        // Nouvelle entrée → heure arrivée
        $conn->query("INSERT INTO presence (utilisateur_id, date_jour, heure_arrivee) VALUES ($uid,'$today','$now')");
    } else {
        // Mise à jour heure départ
        $conn->query("UPDATE presence SET heure_depart='$now' WHERE utilisateur_id=$uid AND date_jour='$today'");
    }

    echo json_encode([
        'success'=>true,
        'nom'=>$user['nom'],
        'prenom'=>$user['prenom'],
        'photo'=>$photoName
    ]);
    exit;
}

// Retourner la liste complète si list=1
if(isset($_GET['list'])){
    $res = $conn->query("SELECT f.nom, f.prenom, f.poste, f.photo, p.heure_arrivee, p.heure_depart 
                         FROM presence p 
                         JOIN fonctionnaires f ON p.utilisateur_id=f.id 
                         WHERE p.date_jour='$today'");
    $data = [];
    while($row = $res->fetch_assoc()){
        $data[] = $row;
    }
    echo json_encode($data);
    exit;
}
?>