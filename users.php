<?php
require_once __DIR__ . '/_layout.php';
$me = require_admin();
$msg = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    check_post();
    $id = (int)($_POST['id'] ?? 0);
    $act = $_POST['act'] ?? '';
    if ($id === (int)$me['id'] && in_array($act, ['delete', 'toggle'], true)) $msg = '⚠ You cannot do this to your own account.';
    elseif ($act === 'delete') { db()->prepare('DELETE FROM users WHERE id=?')->execute([$id]); $msg = t('saved'); }
    elseif ($act === 'toggle') { db()->prepare('UPDATE users SET is_active=1-is_active WHERE id=?')->execute([$id]); $msg = t('saved'); }
    elseif ($act === 'save') {
        $role = ($_POST['role'] ?? '') === 'admin' ? 'admin' : 'user';
        if ($id === (int)$me['id']) $role = 'admin';
        db()->prepare('UPDATE users SET full_name=?, phone=?, role=?, is_expert=?, expert_title=? WHERE id=?')->execute([str($_POST['name'], 120), str($_POST['phone'], 30), $role, isset($_POST['is_expert']) ? 1 : 0, str($_POST['expert_title'] ?? '', 120) ?: null, $id]);
        if (strlen((string)$_POST['password']) >= 8)
            db()->prepare('UPDATE users SET password_hash=? WHERE id=?')->execute([password_hash($_POST['password'], PASSWORD_DEFAULT), $id]);
        $msg = t('saved');
    }
}
layout_head(t('users'), 'users');
if ($msg) echo '<div class="ok">' . e($msg) . '</div>';
foreach (db()->query('SELECT u.*, (SELECT COUNT(*) FROM products WHERE owner_id=u.id) n FROM users u ORDER BY role, id DESC') as $r): ?>
<form method="post" class="card f"><?= csrf_field() ?><input type="hidden" name="id" value="<?= (int)$r['id'] ?>">
  <div class="row">
    <div><label><?= e(t('name')) ?></label><input name="name" value="<?= e($r['full_name']) ?>" required></div>
    <div><label><?= e(t('email')) ?></label><input value="<?= e($r['email']) ?>" disabled></div>
    <div><label><?= e(t('phone')) ?></label><input name="phone" value="<?= e($r['phone']) ?>"></div>
    <div><label><?= e(t('role')) ?></label><select name="role"><option value="user">user</option><option value="admin" <?= $r['role'] === 'admin' ? 'selected' : '' ?>>admin</option></select></div>
    <div><label><?= e(t('new_password')) ?></label><input type="password" name="password" minlength="8" autocomplete="new-password"></div>
    <div><label><?= e(t('expert_title')) ?></label><input name="expert_title" value="<?= e($r['expert_title']) ?>"></div>
  </div>
  <label><input type="checkbox" name="is_expert" <?= $r['is_expert'] ? 'checked' : '' ?>>✔ <?= e(t('expert')) ?></label>
  <div class="acts" style="align-items:center"><button class="btn s" name="act" value="save"><?= e(t('save')) ?></button>
    <button class="btn s o" name="act" value="toggle"><?= e($r['is_active'] ? t('active') . ' ✓' : '✗') ?></button>
    <button class="btn s d" name="act" value="delete" onclick="return confirm('<?= e(t('confirm')) ?>')"><?= e(t('delete')) ?></button>
    <small><?= e(t('created')) ?> <?= e(substr($r['created_at'], 0, 10)) ?> · <?= (int)$r['n'] ?> <?= e(t('products')) ?></small></div>
</form>
<?php endforeach; layout_foot();
