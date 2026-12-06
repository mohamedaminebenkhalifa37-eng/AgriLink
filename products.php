
<?php
require_once __DIR__ . '/_layout.php';
require_admin();

const CATS = [
    'location' => ['location'],
    'service' => ['service'],
    'market' => ['chimie', 'engrais', 'semences', 'outils']
];

const UNITS = ['day', 'ha', 'trip', 'from', 'pc'];
const STATUSES = ['pending', 'published', 'rejected', 'hidden'];

$msg = '';

function save_image(string $old): string {
    if (empty($_FILES['image']['tmp_name']) ||
        !is_uploaded_file($_FILES['image']['tmp_name'])) {
        return $old;
    }

    $ext = [
        'image/jpeg' => 'jpg',
        'image/png' => 'png',
        'image/webp' => 'webp'
    ][mime_content_type($_FILES['image']['tmp_name'])] ?? null;

    if (!$ext || $_FILES['image']['size'] > 5 * 1024 * 1024) {
        return $old;
    }

    if (!is_dir(UPLOAD_DIR)) {
        mkdir(UPLOAD_DIR, 0775, true);
    }

    $fn = 'a_' . bin2hex(random_bytes(6)) . '.' . $ext;

    move_uploaded_file($_FILES['image']['tmp_name'], UPLOAD_DIR . $fn);

    return 'uploads/' . $fn;
}

/* Chemin correct pour les images */
function product_image_src(string $image): string {
    if ($image === '') {
        return '../images/outils.jpg';
    }

    // Images ajoutées par upload dans uploads/
    if (strpos($image, 'uploads/') === 0) {
        return '../' . $image;
    }

    // Images dont le chemin commence déjà par images/
    if (strpos($image, 'images/') === 0) {
        return '../' . $image;
    }

    // Anciennes images : nom seulement, ex. outils.jpg
    return '../images/' . $image;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    check_post();

    $act = $_POST['act'] ?? '';
    $id = (int)($_POST['id'] ?? 0);

    if ($act === 'delete' && $id) {
        db()->prepare('DELETE FROM products WHERE id=?')->execute([$id]);
        $msg = t('saved');

    } elseif (
        $act === 'status' &&
        $id &&
        in_array($_POST['status'] ?? '', STATUSES, true)
    ) {
        db()->prepare('UPDATE products SET status=? WHERE id=?')
            ->execute([$_POST['status'], $id]);

        $msg = t('saved');

    } elseif ($act === 'save') {
        $type = array_key_exists($_POST['type'] ?? '', CATS)
            ? $_POST['type']
            : 'market';

        $cat = in_array($_POST['category'] ?? '', CATS[$type], true)
            ? $_POST['category']
            : CATS[$type][0];

        $unit = in_array($_POST['unit'] ?? '', UNITS, true)
            ? $_POST['unit']
            : 'pc';

        $status = in_array($_POST['status'] ?? '', STATUSES, true)
            ? $_POST['status']
            : 'published';

        $f = [
            $type,
            $cat,
            str($_POST['name_fr'], 180),
            str($_POST['name_en'], 180),
            str($_POST['name_ar'], 180),
            str($_POST['description_fr'], 3000),
            str($_POST['description_en'], 3000),
            str($_POST['description_ar'], 3000),
            max(0, (float)$_POST['price']),
            $unit,
            $status,
            isset($_POST['featured']) ? 1 : 0,
            (int)$_POST['sort_order']
        ];

        if ($id) {
            $old = db()->prepare('SELECT image FROM products WHERE id=?');
            $old->execute([$id]);

            $img = save_image((string)$old->fetchColumn());

            db()->prepare(
                'UPDATE products SET
                type=?,category=?,name_fr=?,name_en=?,name_ar=?,
                description_fr=?,description_en=?,description_ar=?,
                price=?,price_unit=?,status=?,is_featured=?,sort_order=?,
                image=? WHERE id=?'
            )->execute([...$f, $img, $id]);

        } else {
            $img = save_image('outils.jpg');

            db()->prepare(
                'INSERT INTO products
                (type,category,name_fr,name_en,name_ar,
                description_fr,description_en,description_ar,
                price,price_unit,status,is_featured,sort_order,image,code)
                VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)'
            )->execute([
                ...$f,
                $img,
                'a' . bin2hex(random_bytes(5))
            ]);
        }

        $msg = t('saved');
    }
}

layout_head(t('products'), 'products');

if ($msg) {
    echo '<div class="ok">' . e($msg) . '</div>';
}

$edit = $_GET['edit'] ?? null;

if ($edit !== null) {
    $p = [
        'id' => 0,
        'type' => 'market',
        'category' => 'engrais',
        'name_fr' => '',
        'name_en' => '',
        'name_ar' => '',
        'description_fr' => '',
        'description_en' => '',
        'description_ar' => '',
        'price' => 0,
        'price_unit' => 'pc',
        'status' => 'published',
        'is_featured' => 0,
        'sort_order' => 50,
        'image' => ''
    ];

    if ($edit !== 'new') {
        $s = db()->prepare('SELECT * FROM products WHERE id=?');
        $s->execute([(int)$edit]);
        $p = $s->fetch() ?: $p;
    }

    $opt = fn($vals, $cur) => implode('', array_map(
        fn($v) => '<option value="' . e($v) . '"' .
            ($v === $cur ? ' selected' : '') .
            '>' . e(t($v)) . '</option>',
        $vals
    ));
    ?>

    <form method="post" enctype="multipart/form-data" class="card f">
        <?= csrf_field() ?>

        <input type="hidden" name="act" value="save">
        <input type="hidden" name="id" value="<?= (int)$p['id'] ?>">

        <div class="row">
            <div>
                <label><?= e(t('type')) ?></label>
                <select name="type" id="type">
                    <?= $opt(array_keys(CATS), $p['type']) ?>
                </select>
            </div>

            <div>
                <label><?= e(t('category')) ?></label>
                <select name="category" id="cat"
                    data-cur="<?= e($p['category']) ?>"></select>
            </div>

            <div>
                <label><?= e(t('status')) ?></label>
                <select name="status">
                    <?= $opt(STATUSES, $p['status']) ?>
                </select>
            </div>
        </div>

        <div class="grid3">
            <?php foreach (['fr', 'en', 'ar'] as $l): ?>
                <div>
                    <label>
                        <?= e(t('name')) ?> — <?= e(t('text_' . $l)) ?>
                    </label>

                    <input name="name_<?= $l ?>"
                        value="<?= e($p['name_' . $l]) ?>"
                        <?= $l === 'fr' ? 'required' : '' ?>
                        <?= $l === 'ar' ? 'dir="rtl"' : '' ?>>

                    <label style="margin-top:8px">
                        <?= e(t('description')) ?> — <?= e(t('text_' . $l)) ?>
                    </label>

                    <textarea name="description_<?= $l ?>"
                        <?= $l === 'fr' ? 'required' : '' ?>
                        <?= $l === 'ar' ? 'dir="rtl"' : '' ?>><?= e($p['description_' . $l]) ?></textarea>
                </div>
            <?php endforeach; ?>
        </div>

        <div class="row">
            <div>
                <label><?= e(t('price')) ?></label>
                <input type="number" step="0.01" min="0"
                    name="price" value="<?= e($p['price']) ?>">
            </div>

            <div>
                <label><?= e(t('unit')) ?></label>
                <select name="unit">
                    <?= $opt(UNITS, $p['price_unit']) ?>
                </select>
            </div>

            <div>
                <label><?= e(t('order')) ?></label>
                <input type="number" name="sort_order"
                    value="<?= (int)$p['sort_order'] ?>">
            </div>

            <div>
                <label><?= e(t('image')) ?></label>
                <input type="file" name="image"
                    accept="image/jpeg,image/png,image/webp">

                <?php if ($p['image']): ?>
                    <img src="<?= e(product_image_src((string)$p['image'])) ?>"
                        alt=""
                        style="width:70px;margin-top:6px;border-radius:8px">
                <?php endif; ?>
            </div>
        </div>

        <label>
            <input type="checkbox" name="featured"
                <?= $p['is_featured'] ? 'checked' : '' ?>>
            <?= e(t('featured')) ?>
        </label>

        <div class="acts">
            <button class="btn"><?= e(t('save')) ?></button>
            <a class="btn o" href="products.php"><?= e(t('cancel')) ?></a>
        </div>
    </form>

    <script>
    var C = <?= json_encode(CATS) ?>,
        L = <?= json_encode(array_combine(
            ['location','service','chimie','engrais','semences','outils'],
            array_map('t', ['location','service','chimie','engrais','semences','outils'])
        )) ?>,
        ty = document.getElementById('type'),
        ct = document.getElementById('cat');

    function fill() {
        var cur = ct.value || ct.dataset.cur;

        ct.innerHTML = C[ty.value].map(function(c) {
            return '<option value="' + c + '"' +
                (c === cur ? ' selected' : '') +
                '>' + L[c] + '</option>';
        }).join('');
    }

    ty.onchange = function() {
        ct.dataset.cur = '';
        ct.value = '';
        fill();
    };

    fill();
    </script>

    <?php
    layout_foot();
    exit;
}

$fs = $_GET['status'] ?? '';
$ft = $_GET['type'] ?? '';
$q = trim($_GET['q'] ?? '');

$w = [];
$a = [];

if (in_array($fs, STATUSES, true)) {
    $w[] = 'p.status=?';
    $a[] = $fs;
}

if (array_key_exists($ft, CATS)) {
    $w[] = 'p.type=?';
    $a[] = $ft;
}

if ($q !== '') {
    $w[] = '(p.name_fr LIKE ? OR p.name_en LIKE ? OR p.name_ar LIKE ?)';
    array_push($a, "%$q%", "%$q%", "%$q%");
}

$s = db()->prepare(
    'SELECT p.*, u.full_name owner
    FROM products p
    LEFT JOIN users u ON u.id=p.owner_id' .
    ($w ? ' WHERE ' . implode(' AND ', $w) : '') .
    ' ORDER BY p.status="pending" DESC, p.sort_order, p.id DESC'
);

$s->execute($a);
?>

<form class="tools" method="get">
    <input name="q" placeholder="<?= e(t('search')) ?>"
        value="<?= e($q) ?>">

    <select name="type">
        <option value=""><?= e(t('all')) ?></option>
        <?php foreach (array_keys(CATS) as $k): ?>
            <option value="<?= e($k) ?>"
                <?= $ft === $k ? 'selected' : '' ?>>
                <?= e(t($k)) ?>
            </option>
        <?php endforeach; ?>
    </select>

    <select name="status">
        <option value=""><?= e(t('all')) ?></option>
        <?php foreach (STATUSES as $k): ?>
            <option value="<?= e($k) ?>"
                <?= $fs === $k ? 'selected' : '' ?>>
                <?= e(t($k)) ?>
            </option>
        <?php endforeach; ?>
    </select>

    <button class="btn o"><?= e(t('filter')) ?></button>
    <a class="btn" href="?edit=new">+ <?= e(t('add')) ?></a>
</form>

<table>
    <tr>
        <th></th>
        <th><?= e(t('name')) ?></th>
        <th><?= e(t('type')) ?></th>
        <th><?= e(t('price')) ?></th>
        <th><?= e(t('owner')) ?></th>
        <th><?= e(t('status')) ?></th>
        <th></th>
    </tr>

    <?php foreach ($s as $r): ?>
        <tr>
            <td>
                <img src="<?= e(product_image_src((string)$r['image'])) ?>"
                    alt="">
            </td>

            <td>
                <b><?= e($r['name_fr']) ?></b><br>
                <small><?= e($r['name_en']) ?></small>
            </td>

            <td>
                <?= e(t($r['type'])) ?> · <?= e(t($r['category'])) ?>
            </td>

            <td>
                <?= e($r['price']) ?>
                <small><?= e(t($r['price_unit'])) ?></small>
            </td>

            <td><?= e($r['owner'] ?? '—') ?></td>

            <td>
                <span class="badge <?= e($r['status']) ?>">
                    <?= e(t($r['status'])) ?>
                </span>
            </td>

            <td>
                <div class="acts">
                    <?php if ($r['status'] === 'pending'): ?>
                        <?php foreach (['published', 'rejected'] as $st): ?>
                            <form method="post">
                                <?= csrf_field() ?>
                                <input type="hidden" name="act" value="status">
                                <input type="hidden" name="id"
                                    value="<?= (int)$r['id'] ?>">
                                <input type="hidden" name="status"
                                    value="<?= e($st) ?>">

                                <button class="btn s <?= $st === 'rejected' ? 'd' : '' ?>">
                                    <?= e(t($st)) ?>
                                </button>
                            </form>
                        <?php endforeach; ?>
                    <?php endif; ?>

                    <a class="btn s o"
                        href="?edit=<?= (int)$r['id'] ?>">
                        <?= e(t('edit')) ?>
                    </a>

                    <form method="post"
                        onsubmit="return confirm('<?= e(t('confirm')) ?>')">
                        <?= csrf_field() ?>
                        <input type="hidden" name="act" value="delete">
                        <input type="hidden" name="id"
                            value="<?= (int)$r['id'] ?>">

                        <button class="btn s d">
                            <?= e(t('delete')) ?>
                        </button>
                    </form>
                </div>
            </td>
        </tr>
    <?php endforeach; ?>
</table>

<?php layout_foot(); ?>
