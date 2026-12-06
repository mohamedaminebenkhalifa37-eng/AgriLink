<?php
require_once __DIR__ . '/_layout.php';
require_admin();
$keys = ['site_name', 'phone', 'email', 'address', 'facebook', 'instagram', 'notify_email'];
$msg = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    check_post();
    $ins = db()->prepare('INSERT INTO settings (k,v) VALUES (?,?) ON DUPLICATE KEY UPDATE v=VALUES(v)');
    foreach ($keys as $k) $ins->execute([$k, str($_POST[$k] ?? '', 255)]);
    $ins->execute(['auto_publish_user_listings', isset($_POST['auto_publish']) ? '1' : '0']);
    $msg = t('saved');
}
$cur = [];
foreach (db()->query('SELECT k,v FROM settings') as $r) $cur[$r['k']] = $r['v'];
layout_head(t('settings'), 'settings');
if ($msg) echo '<div class="ok">' . e($msg) . '</div>';
?>
<form method="post" class="card f"><?= csrf_field() ?>
  <div class="row">
  <?php foreach ($keys as $k): ?>
    <div><label><?= e(t($k)) ?></label><input name="<?= $k ?>" value="<?= e($cur[$k] ?? '') ?>"></div>
  <?php endforeach; ?>
  </div>
  <label><input type="checkbox" name="auto_publish" <?= ($cur['auto_publish_user_listings'] ?? '0') === '1' ? 'checked' : '' ?>><?= e(t('auto_publish')) ?></label>
  <div><button class="btn"><?= e(t('save')) ?></button></div>
</form>
<?php layout_foot();
