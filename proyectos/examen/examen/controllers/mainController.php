<?php
require_once("models/User.php");
require_once("models/UserRepository.php");
require_once("models/Vehicle.php");
require_once("models/VehicleRepository.php");

session_start();

if (isset($_GET['c'])) {
    require_once("controllers/" . $_GET['c'] . "Controller.php");
}

if (isset($_GET['login'])) {
    require_once('views/login.phtml');
    exit;
}

if (isset($_GET['register'])) {
    require_once('views/register.phtml');
    exit;
}

require_once("views/mainView.phtml");
