<?php
require_once __DIR__ . '/_layout.php';
require_admin();
$KINDS = ['question', 'expert_question', 'buy', 'rent_product', 'rent_land', 'job'];
$msg = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    check_post();
    $id = (int)($_POST['id'] ?? 0); $act = $_POST['act'] ?? '';
    if ($act === 'delete') db()->prepare('DELETE FROM posts WHERE id=?')->execute([$id]);
    elseif ($act === 'toggle') db()->prepare("UPDATE posts SET status=IF(status='published','hidden','published') WHERE id=?")->execute([$id]);
    elseif ($act === 'delcomment') db()->prepare('DELETE FROM comments WHERE id=?')->execute([(int)($_POST['cid'] ?? 0)]);
    $msg = t('saved');
}
layout_head(t('community'), 'community');
if ($msg) echo '<div class="ok">' . e($msg) . '</div>';
$fk = $_GET['kind'] ?? ''; $q = trim($_GET['q'] ?? '');
$w = []; $a = [];
if (in_array($fk, $KINDS, true)) { $w[] = 'p.kind=?'; $a[] = $fk; }
if ($q !== '') { $w[] = '(p.title LIKE ? OR p.body LIKE ?)'; $a[] = "%$q%"; $a[] = "%$q%"; }
$s = db()->prepare('SELECT p.*, u.full_name, (SELECT COUNT(*) FROM comments c WHERE c.post_id=p.id) nc FROM posts p JOIN users u ON u.id=p.user_id' . ($w ? ' WHERE ' . implode(' AND ', $w) : '') . ' ORDER BY p.id DESC LIMIT 200');
$s->execute($a);
echo '<form class="tools" method="get"><input name="q" placeholder="' . e(t('search')) . '" value="' . e($q) . '"><select name="kind"><option value="">' . e(t('all')) . '</option>';
foreach ($KINDS as $k) echo '<option value="' . $k . '"' . ($fk === $k ? ' selected' : '') . '>' . e(t($k)) . '</option>';
echo '</select><button class="btn o">' . e(t('filter')) . '</button></form>';
$rows = $s->fetchAll();
if (!$rows) echo '<div class="card">' . e(t('empty')) . '</div>';
foreach ($rows as $r) {
    echo '<div class="card"><div class="acts" style="justify-content:space-between"><div><span class="badge">' . e(t($r['kind'])) . '</span> <span class="badge ' . e($r['status']) . '">' . e(t($r['status'])) . '</span> <b>' . e($r['title']) . '</b></div>'
       . '<small>' . e($r['full_name']) . ' · ' . e($r['governorate'] ?: '—') . ' · ' . e(substr($r['created_at'], 0, 16)) . ($r['lat'] !== null ? ' · 📍' . e($r['lat']) . ',' . e($r['lng']) : '') . '</small></div>'
       . '<p>' . nl2br(e($r['body'])) . '</p>';
    if ($r['nc']) {
        echo '<details><summary>' . e(t('comments')) . ' (' . (int)$r['nc'] . ')</summary>';
        $c = db()->prepare('SELECT c.*, u.full_name FROM comments c JOIN users u ON u.id=c.user_id WHERE c.post_id=? ORDER BY c.id'); $c->execute([$r['id']]);
        foreach ($c as $cm)
            echo '<div style="border-top:1px solid #e2e8dc;padding:8px 0"><b>' . e($cm['full_name']) . '</b>' . ($cm['is_expert_answer'] ? ' <span class="badge published">✔ ' . e(t('expert')) . '</span>' : '') . ' <small>' . e($cm['created_at']) . '</small><br>' . nl2br(e($cm['body']))
               . '<form method="post" style="display:inline" onsubmit="return confirm(\'' . e(t('confirm')) . '\')">' . csrf_field() . '<input type="hidden" name="act" value="delcomment"><input type="hidden" name="cid" value="' . (int)$cm['id'] . '"> <button class="btn s d">' . e(t('delete')) . '</button></form></div>';
        echo '</details>';
    }
    echo '<div class="acts" style="margin-top:8px"><form method="post">' . csrf_field() . '<input type="hidden" name="act" value="toggle"><input type="hidden" name="id" value="' . (int)$r['id'] . '"><button class="btn s o">' . e($r['status'] === 'published' ? t('hidden') : t('published')) . '</button></form>'
       . '<form method="post" onsubmit="return confirm(\'' . e(t('confirm')) . '\')">' . csrf_field() . '<input type="hidden" name="act" value="delete"><input type="hidden" name="id" value="' . (int)$r['id'] . '"><button class="btn s d">' . e(t('delete')) . '</button></form></div></div>';
}
layout_foot();
