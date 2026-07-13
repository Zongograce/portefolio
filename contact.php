<?php
if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $nom = trim($_POST["name"] ?? "");
    $email = trim($_POST["email"] ?? "");
    $entreprise = trim($_POST["entreprise"] ?? "");
    $message = trim($_POST["message"] ?? "");

    if ($nom === "" || $email === "" || $entreprise === "" || $message === "") {
        exit("Tous les champs sont obligatoires.");
    }

    $email = filter_var($email, FILTER_SANITIZE_EMAIL);

    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        exit("Adresse email invalide.");
    }

    $destinataire = "zongolydie21@gmail.com"; // remplace par ton email
    $sujet = "Nouveau message : " . $entreprise;

    $contenu = "Nom : " . $nom . "\n";
    $contenu .= "Email : " . $email . "\n\n";
    $contenu .= "Message :\n" . $message . "\n";

    $headers = "From: " . $email . "\r\n";
    $headers .= "Reply-To: " . $email . "\r\n";
    $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

    if (mail($destinataire, $sujet, $contenu, $headers)) {
        echo "Message envoyé avec succès.";
    } else {
        echo "Erreur lors de l'envoi du message.";
    }
} else {
    echo "Accès non autorisé.";
}
?>