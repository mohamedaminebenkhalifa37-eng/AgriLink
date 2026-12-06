<?php
require_once __DIR__ . '/api/bootstrap.php';
if (isset($_GET['lang']) && in_array($_GET['lang'], ['fr', 'en', 'ar'], true)) $_SESSION['alang'] = $_GET['lang'];
$LANG = $_SESSION['alang'] ?? 'fr';

$T = [
 'dashboard'=>['Tableau de bord','Dashboard','لوحة القيادة'],
 'community'=>['Communauté','Community','المجتمع'],
 'expert'=>['Expert vérifié','Verified expert','خبير موثوق'],
 'expert_title'=>['Titre d’expert (ex. Agronome)','Expert title (e.g. Agronomist)','صفة الخبير (مثلا مهندس فلاحي)'],
 'author'=>['Auteur','Author','الكاتب'],
 'comments'=>['Réponses','Replies','الأجوبة'],
 'title'=>['Titre','Title','العنوان'],
 'question'=>['Question','Question','سؤال'],'expert_question'=>['Question à un expert','Ask an expert','سؤال لخبير'],'buy'=>['Achat','Wanted to buy','نحب نشري'],'rent_product'=>['Location matériel','Equipment for rent','كراء معدّات'],'rent_land'=>['Location de terre','Land for rent','كراء أرض'],'job'=>['Emploi agricole','Farm job','خدمة فلاحية'],
 'new_posts'=>['Publications communauté','Community posts','نشريات المجتمع'],
 'products'=>['Produits & offres','Products & offers','المنتوجات والعروض'],
 'requests'=>['Demandes','Requests','الطلبات'],
 'messages'=>['Messages','Messages','الرسائل'],
 'users'=>['Utilisateurs','Users','المستخدمون'],
 'settings'=>['Paramètres','Settings','الإعدادات'],
 'logout'=>['Déconnexion','Log out','خروج'],
 'login'=>['Connexion','Log in','دخول'],
 'email'=>['Email','Email','البريد'],
 'password'=>['Mot de passe','Password','كلمة السر'],
 'save'=>['Enregistrer','Save','حفظ'],
 'cancel'=>['Annuler','Cancel','إلغاء'],
 'edit'=>['Modifier','Edit','تعديل'],
 'delete'=>['Supprimer','Delete','حذف'],
 'confirm'=>['Confirmer ?','Are you sure?','متأكد؟'],
 'add'=>['Ajouter','Add new','إضافة'],
 'type'=>['Type','Type','النوع'],
 'category'=>['Catégorie','Category','الصنف'],
 'name'=>['Nom','Name','الاسم'],
 'description'=>['Description','Description','الوصف'],
 'price'=>['Prix (DT)','Price (TND)','الثمن (د.ت)'],
 'unit'=>['Unité de prix','Price unit','وحدة الثمن'],
 'image'=>['Image','Image','الصورة'],
 'status'=>['Statut','Status','الحالة'],
 'featured'=>['Affiché sur l’accueil','Show on home page','يظهر في الرئيسية'],
 'order'=>['Ordre','Order','الترتيب'],
 'owner'=>['Propriétaire','Owner','المالك'],
 'date'=>['Date','Date','التاريخ'],
 'phone'=>['Téléphone','Phone','الهاتف'],
 'gov'=>['Gouvernorat','Governorate','الولاية'],
 'item'=>['Article','Item','العنصر'],
 'message'=>['Message','Message','الرسالة'],
 'note'=>['Note interne','Internal note','ملاحظة داخلية'],
 'role'=>['Rôle','Role','الدور'],
 'active'=>['Actif','Active','نشط'],
 'created'=>['Créé le','Created','أنشئ في'],
 'saved'=>['Enregistré.','Saved.','تم الحفظ.'],
 'empty'=>['Aucun élément.','Nothing here yet.','لا شيء.'],
 'new'=>['Nouveau','New','جديد'],'in_progress'=>['En cours','In progress','في الإنجاز'],
 'completed'=>['Terminé','Completed','مكتمل'],'cancelled'=>['Annulé','Cancelled','ملغى'],
 'read'=>['Lu','Read','مقروء'],'answered'=>['Répondu','Answered','تم الرد'],
 'pending'=>['En attente','Pending','في الانتظار'],'published'=>['Publié','Published','منشور'],
 'rejected'=>['Refusé','Rejected','مرفوض'],'hidden'=>['Masqué','Hidden','مخفي'],
 'location'=>['Location','Rental','كراء'],'service'=>['Service','Service','خدمة'],'market'=>['Marketplace','Marketplace','السوق'],
 'chimie'=>['Chimique','Chemical','كيميائي'],'engrais'=>['Engrais','Fertiliser','سماد'],'semences'=>['Semences','Seeds','بذور'],'outils'=>['Outils','Tools','أدوات'],
 'day'=>['/ jour','/ day','/ نهار'],'ha'=>['/ ha','/ ha','/ هكتار'],'trip'=>['/ trajet','/ trip','/ سفرة'],'from'=>['À partir de','From','ابتداء من'],'pc'=>['Pièce','Per piece','للقطعة'],
 'site_name'=>['Nom du site','Site name','اسم الموقع'],'address'=>['Adresse','Address','العنوان'],
 'notify_email'=>['Email de notification (nouvelles demandes)','Notification email (new requests)','بريد التنبيه (طلبات جديدة)'],
 'auto_publish'=>['Publier automatiquement les annonces des utilisateurs','Auto-publish user listings','نشر إعلانات المستخدمين تلقائيا'],
 'new_password'=>['Nouveau mot de passe (laisser vide = inchangé)','New password (leave empty = unchanged)','كلمة سر جديدة (فارغ = بدون تغيير)'],
 'bad_login'=>['Identifiants incorrects.','Wrong credentials.','بيانات خاطئة.'],
 'filter'=>['Filtrer','Filter','تصفية'],'all'=>['Tous','All','الكل'],
 'search'=>['Rechercher','Search','بحث'],
 'text_fr'=>['Français','French','الفرنسية'],'text_en'=>['Anglais','English','الإنجليزية'],'text_ar'=>['Arabe','Arabic','العربية'],
 'total_products'=>['Produits publiés','Published products','منتوجات منشورة'],
 'new_requests'=>['Nouvelles demandes','New requests','طلبات جديدة'],
 'new_messages'=>['Nouveaux messages','New messages','رسائل جديدة'],
 'pending_listings'=>['Annonces à valider','Listings to review','إعلانات للمراجعة'],
 'total_users'=>['Utilisateurs','Users','المستخدمون'],
 'view_site'=>['Voir le site','View site','عرض الموقع'],
];
function t(string $k): string { global $T, $LANG; $i = ['fr'=>0,'en'=>1,'ar'=>2][$LANG]; return $T[$k][$i] ?? $k; }
function e($v): string { return htmlspecialchars((string)$v, ENT_QUOTES, 'UTF-8'); }

function require_admin(): array {
    $u = current_user();
    if (!$u || $u['role'] !== 'admin') { header('Location: login.php'); exit; }
    return $u;
}
function check_post(): void {
    if ($_SERVER['REQUEST_METHOD'] === 'POST' && !csrf_check($_POST['csrf'] ?? '')) { http_response_code(400); exit('Bad CSRF token'); }
}
function csrf_field(): string { return '<input type="hidden" name="csrf" value="' . e(csrf_token()) . '">'; }

function layout_head(string $title, string $active = ''): void {
    global $LANG;
    $dir = $LANG === 'ar' ? 'rtl' : 'ltr';
    $nav = ['index'=>'dashboard','products'=>'products','community'=>'community','requests'=>'requests','messages'=>'messages','users'=>'users','settings'=>'settings'];
    $qs = fn($l) => '?' . http_build_query(array_merge($_GET, ['lang' => $l]));
    echo '<!DOCTYPE html><html lang="' . $LANG . '" dir="' . $dir . '"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
       . '<title>' . e($title) . ' — AgriLink Admin</title><link rel="stylesheet" href="admin.css"></head><body>'
       . '<aside class="side"><div class="brand">Agri<b>Link</b><small>Back office</small></div><nav>';
    foreach ($nav as $f => $k) echo '<a href="' . $f . '.php"' . ($active === $f ? ' class="on"' : '') . '>' . e(t($k)) . '</a>';
    echo '</nav><div class="side-b"><a href="../index.html" target="_blank">↗ ' . e(t('view_site')) . '</a><a href="logout.php">⏻ ' . e(t('logout')) . '</a>'
       . '<div class="langs"><a href="' . e($qs('fr')) . '">FR</a><a href="' . e($qs('en')) . '">EN</a><a href="' . e($qs('ar')) . '">عربي</a></div></div></aside>'
       . '<main class="main"><h1>' . e($title) . '</h1>';
}
function layout_foot(): void { echo '</main></body></html>'; }
