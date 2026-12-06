<?php
require_once __DIR__ . '/_layout.php';
$exists = (int)db()->query("SELECT COUNT(*) FROM users WHERE role='admin'")->fetchColumn();
$msg = '';
if ($exists) { header('Location: login.php'); exit; }
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    check_post();
    $n = str($_POST['name'] ?? '', 120); $em = str($_POST['email'] ?? '', 190); $pw = (string)($_POST['password'] ?? '');
    if ($n && filter_var($em, FILTER_VALIDATE_EMAIL) && strlen($pw) >= 8) {
        db()->prepare("INSERT INTO users (full_name,email,password_hash,role) VALUES (?,?,?, 'admin') ON DUPLICATE KEY UPDATE role='admin', password_hash=VALUES(password_hash)")
            ->execute([$n, $em, password_hash($pw, PASSWORD_DEFAULT)]);
        header('Location: login.php'); exit;
    }
    $msg = 'Min. 8 characters password, valid email.';
}
?><!DOCTYPE html><html><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Setup</title><link rel="stylesheet" href="admin.css"></head>
<body class="lg"><div class="card login"><h1>AgriLink — first setup</h1><p>Create the administrator account.</p>
<?php if ($msg) echo '<div class="err">' . e($msg) . '</div>'; ?>
<form method="post" class="f"><?= csrf_field() ?>
<div><label>Name</label><input name="name" required></div>
<div><label>Email</label><input type="email" name="email" required></div>
<div><label>Password (8+)</label><input type="password" name="password" minlength="8" required></div>
<button class="btn">Create admin</button></form></div></body></html>
