<?php
require_once __DIR__ . '/_layout.php';
$err = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    check_post();
    $s = db()->prepare("SELECT id,password_hash FROM users WHERE email=? AND role='admin' AND is_active=1");
    $s->execute([str($_POST['email'] ?? '', 190)]);
    $u = $s->fetch();
    if ($u && password_verify((string)($_POST['password'] ?? ''), $u['password_hash'])) {
        session_regenerate_id(true);
        $_SESSION['uid'] = (int)$u['id'];
        header('Location: index.php'); exit;
    }
    $err = t('bad_login');
}
?><!DOCTYPE html><html lang="<?= $LANG ?>" dir="<?= $LANG === 'ar' ? 'rtl' : 'ltr' ?>"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>AgriLink Admin</title><link rel="stylesheet" href="admin.css"></head>
<body class="lg"><div class="card login"><div class="brand" style="color:var(--g)">Agri<b>Link</b><small>Back office</small></div>
<?php if ($err) echo '<div class="err">' . e($err) . '</div>'; ?>
<form method="post" class="f"><?= csrf_field() ?>
<div><label><?= e(t('email')) ?></label><input type="email" name="email" required autofocus></div>
<div><label><?= e(t('password')) ?></label><input type="password" name="password" required></div>
<button class="btn"><?= e(t('login')) ?></button></form>
<p class="langs" style="margin-top:14px"><a href="?lang=fr">FR</a> <a href="?lang=en">EN</a> <a href="?lang=ar">عربي</a></p></div></body></html>
