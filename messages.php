<?php
require_once __DIR__ . '/_layout.php';
require_admin();
$ST = ['new', 'read', 'answered'];
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    check_post();
    $id = (int)($_POST['id'] ?? 0);
    if (($_POST['act'] ?? '') === 'delete') db()->prepare('DELETE FROM contact_messages WHERE id=?')->execute([$id]);
    elseif (in_array($_POST['status'] ?? '', $ST, true)) db()->prepare('UPDATE contact_messages SET status=? WHERE id=?')->execute([$_POST['status'], $id]);
    header('Location: messages.php' . (!empty($_GET['status']) ? '?status=' . urlencode($_GET['status']) : '')); exit;
}
layout_head(t('messages'), 'messages');
$fs = $_GET['status'] ?? '';
$s = db()->prepare('SELECT * FROM contact_messages' . (in_array($fs, $ST, true) ? ' WHERE status=?' : '') . ' ORDER BY id DESC LIMIT 300');
$s->execute(in_array($fs, $ST, true) ? [$fs] : []);
echo '<form class="tools" method="get"><select name="status"><option value="">' . e(t('all')) . '</option>';
foreach ($ST as $k) echo '<option value="' . $k . '"' . ($fs === $k ? ' selected' : '') . '>' . e(t($k)) . '</option>';
echo '</select><button class="btn o">' . e(t('filter')) . '</button></form>';
$rows = $s->fetchAll();
if (!$rows) echo '<div class="card">' . e(t('empty')) . '</div>';
foreach ($rows as $r) {
    echo '<div class="card"><div class="acts" style="justify-content:space-between"><div><b>' . e($r['full_name']) . '</b> · <a href="mailto:' . e($r['email']) . '">' . e($r['email']) . '</a> · <small>' . e($r['created_at']) . '</small></div>'
       . '<span class="badge ' . e($r['status']) . '">' . e(t($r['status'])) . '</span></div><p>' . nl2br(e($r['message'])) . '</p><div class="acts">';
    foreach ($ST as $k) if ($k !== $r['status'])
        echo '<form method="post">' . csrf_field() . '<input type="hidden" name="id" value="' . (int)$r['id'] . '"><input type="hidden" name="status" value="' . $k . '"><button class="btn s o">' . e(t($k)) . '</button></form>';
    echo '<form method="post" onsubmit="return confirm(\'' . e(t('confirm')) . '\')">' . csrf_field() . '<input type="hidden" name="act" value="delete"><input type="hidden" name="id" value="' . (int)$r['id'] . '"><button class="btn s d">' . e(t('delete')) . '</button></form></div></div>';
}
layout_foot();
