<?php
require_once __DIR__ . '/../api/bootstrap.php';
$_SESSION = [];
session_destroy();
header('Location: login.php');
