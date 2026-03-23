<?php
include 'db.php';

$message = '';

if(isset($_POST['nom'], $_POST['prenom'], $_POST['poste'], $_POST['qr_code'])){
    $nom = $_POST['nom'];
    $prenom = $_POST['prenom'];
    $poste = $_POST['poste'];
    $qr_code = $_POST['qr_code'];
    $photo = 'default.jpg'; // photo par défaut

    $stmt = $conn->prepare("INSERT INTO fonctionnaires (nom, prenom, poste, qr_code, photo) VALUES (?,?,?,?,?)");
    $stmt->bind_param("sssss", $nom, $prenom, $poste, $qr_code, $photo);
    
    if($stmt->execute()){
        $message = "✅ Utilisateur ajouté avec succès !";
    } else {
        $message = "❌ Erreur : " . $stmt->error;
    }
}
?>

<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Ajouter Fonctionnaire - MarqueMoi</title>
<style>
body {
    font-family: 'Segoe UI', sans-serif;
    background-color: #f4f9f4;
    display: flex;
    justify-content: center;
    padding: 50px;
}
.container {
    background: #fff;
    padding: 30px 40px;
    border-radius: 12px;
    box-shadow: 0px 6px 15px rgba(0,0,0,0.1);
    width: 100%;
    max-width: 500px;
}
h1 {
    text-align: center;
    color: #2e7d32;
    margin-bottom: 20px;
}
form input {
    width: 100%;
    padding: 10px;
    margin-bottom: 15px;
    border-radius: 6px;
    border: 1px solid #ccc;
}
form button {
    background-color: #2e7d32;
    color: #fff;
    padding: 10px 0;
    width: 100%;
    border: none;
    border-radius: 6px;
    font-size: 16px;
    cursor: pointer;
}
form button:hover {
    background-color: #27632a;
}
.message {
    margin-bottom: 15px;
    padding: 10px;
    border-radius: 6px;
    text-align: center;
}
.success { background-color: #d4edda; color: #155724; }
.error { background-color: #f8d7da; color: #721c24; }
</style>
</head>
<body>

<div class="container">
    <h1>Ajouter Fonctionnaire</h1>

    <?php if($message): ?>
        <div class="message <?= strpos($message,'✅')!==false ? 'success':'error' ?>">
            <?= $message ?>
        </div>
    <?php endif; ?>

    <form method="post">
        <input type="text" name="nom" placeholder="Nom" required>
        <input type="text" name="prenom" placeholder="Prénom" required>
        <input type="text" name="poste" placeholder="Poste">
        <input type="text" name="qr_code" placeholder="QR Code unique" required>
        <button type="submit">Ajouter</button>
    </form>
</div>

</body>
</html>