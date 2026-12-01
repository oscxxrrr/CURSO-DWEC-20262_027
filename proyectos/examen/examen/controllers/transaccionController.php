<?php

if (isset($_GET['Comprar'])) {
    $db = DB::connect();
    $userId = $_SESSION['user']->getId();
    $db->query("UPDATE coches SET estado = 'comprado', propietario_actual_id = $userId WHERE id =" . $_GET['Comprar']);
    header("Location: index.php");
    exit;
}

header("Location: index.php");
exit;
