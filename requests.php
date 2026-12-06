<?php
require_once __DIR__ . '/_layout.php';
require_admin();
$ST = ['new', 'in_progress', 'completed', 'cancelled'];
$msg = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    check_post();
    $id = (int)($_POST['id'] ?? 0);
    if (($_POST['act'] ?? '') === 'delete') db()->prepare('DELETE FROM service_requests WHERE id=?')->execute([$id]);
    elseif (in_array($_POST['status'] ?? '', $ST, true))
        db()->prepare('UPDATE service_requests SET status=?, admin_note=? WHERE id=?')->execute([$_POST['status'], str($_POST['note'] ?? '', 2000), $id]);
    $msg = t('saved');
}
layout_head(t('requests'), 'requests');
if ($msg) echo '<div class="ok">' . e($msg) . '</div>';
$fs = $_GET['status'] ?? '';
$s = db()->prepare('SELECT * FROM service_requests' . (in_array($fs, $ST, true) ? ' WHERE status=?' : '') . ' ORDER BY id DESC LIMIT 300');
$s->execute(in_array($fs, $ST, true) ? [$fs] : []);
echo '<form class="tools" method="get"><select name="status"><option value="">' . e(t('all')) . '</option>';
foreach ($ST as $k) echo '<option value="' . $k . '"' . ($fs === $k ? ' selected' : '') . '>' . e(t($k)) . '</option>';
echo '</select><button class="btn o">' . e(t('filter')) . '</button></form>';
$rows = $s->fetchAll();
if (!$rows) echo '<div class="card">' . e(t('empty')) . '</div>';
else {
    echo '<table><tr><th>' . e(t('date')) . '</th><th>' . e(t('item')) . '</th><th>' . e(t('name')) . ' / ' . e(t('phone')) . '</th><th>' . e(t('gov')) . '</th><th>' . e(t('message')) . '</th><th>' . e(t('status')) . '</th></tr>';
    foreach ($rows as $r) {
        echo '<tr><td>' . e(substr($r['created_at'], 0, 10)) . '<br><small>→ ' . e($r['requested_date']) . '</small></td><td>' . e($r['item_name']) . '</td>'
           . '<td>' . e($r['full_name']) . '<br><a href="tel:' . e($r['phone']) . '">' . e($r['phone']) . '</a></td><td>' . e($r['governorate']) . '</td><td>' . nl2br(e($r['message'])) . '</td>'
           . '<td><form method="post" class="f" style="gap:6px;min-width:170px">' . csrf_field() . '<input type="hidden" name="id" value="' . (int)$r['id'] . '"><select name="status">';
        foreach ($ST as $k) echo '<option value="' . $k . '"' . ($r['status'] === $k ? ' selected' : '') . '>' . e(t($k)) . '</option>';
        echo '</select><input name="note" placeholder="' . e(t('note')) . '" value="' . e($r['admin_note']) . '"><div class="acts"><button class="btn s">' . e(t('save')) . '</button></div></form>'
           . '<form method="post" onsubmit="return confirm(\'' . e(t('confirm')) . '\')">' . csrf_field() . '<input type="hidden" name="act" value="delete"><input type="hidden" name="id" value="' . (int)$r['id'] . '"><button class="btn s d" style="margin-top:6px">' . e(t('delete')) . '</button></form></td></tr>';
    }
    echo '</table>';
}
layout_foot();
