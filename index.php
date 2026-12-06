<?php
require_once __DIR__ . '/_layout.php';
require_admin();
$c = fn($sql) => (int)db()->query($sql)->fetchColumn();
layout_head(t('dashboard'), 'index');
$cards = [
  ['total_products', $c("SELECT COUNT(*) FROM products WHERE status='published'"), 'products.php'],
  ['pending_listings', $c("SELECT COUNT(*) FROM products WHERE status='pending'"), 'products.php?status=pending'],
  ['new_requests', $c("SELECT COUNT(*) FROM service_requests WHERE status='new'"), 'requests.php?status=new'],
  ['new_messages', $c("SELECT COUNT(*) FROM contact_messages WHERE status='new'"), 'messages.php?status=new'],
  ['total_users', $c("SELECT COUNT(*) FROM users WHERE role='user'"), 'users.php'],
];
echo '<div class="stats">';
foreach ($cards as [$k, $n, $l]) echo '<a class="stat" href="' . $l . '"><b>' . $n . '</b><span>' . e(t($k)) . '</span></a>';
echo '</div><h2>' . e(t('requests')) . '</h2><table><tr><th>' . e(t('date')) . '</th><th>' . e(t('item')) . '</th><th>' . e(t('name')) . '</th><th>' . e(t('phone')) . '</th><th>' . e(t('status')) . '</th></tr>';
foreach (db()->query('SELECT * FROM service_requests ORDER BY id DESC LIMIT 8') as $r)
    echo '<tr><td>' . e(substr($r['created_at'], 0, 10)) . '</td><td>' . e($r['item_name']) . '</td><td>' . e($r['full_name']) . '</td><td>' . e($r['phone']) . '</td><td><span class="badge ' . e($r['status']) . '">' . e(t($r['status'])) . '</span></td></tr>';
echo '</table>';
layout_foot();
