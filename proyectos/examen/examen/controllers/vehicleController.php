<?php

if (isset($_GET['solicitar'])) {
    require_once('views/solicitarVenta.phtml');
    exit;
}

if (isset($_POST['solicitarVenta'])) {
    $coche = new Vehicle(null, $_POST['marca'], $_POST['modelo'], $_POST['anio'], $_POST['km'], $_POST['ultima_itv'], $_POST['precio'], 'pendiente_revision', $_SESSION['user']->getId());
    $coche->save();

    header("Location: index.php");
    exit;
}

if (isset($_GET['aceptar'])) {
    VehicleRepository::cambiarEstado($_GET['aceptar'], 'disponible');
    header("Location: index.php");
    exit;
}

if (isset($_GET['rechazar'])) {
    VehicleRepository::cambiarEstado($_GET['rechazar'], 'en_proceso');
    header("Location: index.php");
    exit;
}

if (isset($_GET['cancelar'])) {
    VehicleRepository::cambiarEstado($_GET['cancelar'], 'cancelado');
    header("Location: index.php");
    exit;
}

if(isset($_GET['edit'])){
    $coche = VehicleRepository::vehicleById($_GET['edit']);
    require_once('views/editarCoche.phtml');
    exit;
}

if (isset($_GET['delete'])) {
    $db = DB::Connect();
    $stmt = $db->prepare("DELETE FROM coches WHERE id = ?");
    $stmt->execute([$_GET['delete']]);
}
header("Location: index.php");
exit;
