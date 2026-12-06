-- AgriLink database (MySQL / MariaDB)  -- import with phpMyAdmin or: mysql -u root < database.sql
CREATE DATABASE IF NOT EXISTS agrilink_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE agrilink_db;

CREATE TABLE IF NOT EXISTS users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(190) NOT NULL UNIQUE,
  phone VARCHAR(30) NULL,
  password_hash VARCHAR(255) NOT NULL,
  is_expert TINYINT(1) NOT NULL DEFAULT 0,
  expert_title VARCHAR(120) NULL,
  role ENUM('user','admin') NOT NULL DEFAULT 'user',
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS products (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  code VARCHAR(20) NOT NULL UNIQUE,
  type ENUM('location','service','market') NOT NULL,
  category VARCHAR(40) NOT NULL,
  name_fr VARCHAR(180) NOT NULL,
  name_en VARCHAR(180) NOT NULL DEFAULT '',
  name_ar VARCHAR(180) NOT NULL DEFAULT '',
  description_fr TEXT NOT NULL,
  description_en TEXT NULL,
  description_ar TEXT NULL,
  image VARCHAR(180) NOT NULL DEFAULT 'outils.jpg',
  price DECIMAL(10,2) NOT NULL DEFAULT 0,
  price_unit ENUM('day','ha','trip','from','pc') NOT NULL DEFAULT 'pc',
  owner_id INT UNSIGNED NULL,
  status ENUM('pending','published','rejected','hidden') NOT NULL DEFAULT 'published',
  is_featured TINYINT(1) NOT NULL DEFAULT 0,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_products_owner FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_products_type (type, status)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS service_requests (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NULL,
  product_id INT UNSIGNED NULL,
  item_name VARCHAR(180) NOT NULL,
  full_name VARCHAR(120) NOT NULL,
  phone VARCHAR(30) NOT NULL,
  governorate VARCHAR(80) NOT NULL,
  requested_date DATE NOT NULL,
  message TEXT NULL,
  status ENUM('new','in_progress','completed','cancelled') NOT NULL DEFAULT 'new',
  admin_note TEXT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_requests_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  CONSTRAINT fk_requests_product FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL,
  INDEX idx_requests_status (status)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS contact_messages (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(190) NOT NULL,
  message TEXT NOT NULL,
  status ENUM('new','read','answered') NOT NULL DEFAULT 'new',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS posts (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  kind ENUM('question','expert_question','buy','rent_product','rent_land','job') NOT NULL,
  title VARCHAR(180) NOT NULL,
  body TEXT NOT NULL,
  price DECIMAL(10,2) NULL,
  price_unit ENUM('day','month','year','ha','pc') NULL,
  governorate VARCHAR(80) NULL,
  lat DECIMAL(9,6) NULL,
  lng DECIMAL(9,6) NULL,
  contact_phone VARCHAR(30) NULL,
  image VARCHAR(180) NULL,
  status ENUM('published','hidden') NOT NULL DEFAULT 'published',
  is_closed TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_posts_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_posts_kind (kind, status, created_at)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS comments (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  post_id INT UNSIGNED NOT NULL,
  user_id INT UNSIGNED NOT NULL,
  body TEXT NOT NULL,
  is_expert_answer TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_comments_post FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
  CONSTRAINT fk_comments_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS settings (
  k VARCHAR(60) PRIMARY KEY,
  v TEXT NULL
) ENGINE=InnoDB;

INSERT IGNORE INTO settings (k,v) VALUES
('site_name','AgriLink'),('phone','+216 20 123 456'),('email','contact@agrilink.tn'),
('address','Tunis, Tunisie'),('facebook',''),('instagram',''),
('notify_email',''),('auto_publish_user_listings','0');

INSERT IGNORE INTO products
(code,type,category,name_fr,name_en,name_ar,description_fr,description_en,description_ar,image,price,price_unit,is_featured,sort_order) VALUES
('l1','location','location','Tracteur 90 CV avec chauffeur','90 HP tractor with driver','جرّار 90 حصان مع سائق','Tracteur polyvalent pour labour, transport et travaux de saison.','Versatile tractor for ploughing, transport and seasonal work.','جرّار متعدّد الاستعمالات للحرث والنقل وخدمات الموسم.','tracteur-coucher.jpg',180,'day',1,1),
('l2','location','location','Semoir de précision 4 rangs','4-row precision seeder','آلة بذر دقيقة 4 خطوط','Semis régulier et économe en semences.','Even sowing that saves seed.','بذر منتظم وتوفير في البذور.','semoir.jpg',90,'day',0,2),
('l3','location','location','Pulvérisateur tracté 600 L','600 L towed sprayer','رشّاشة مجرورة 600 لتر','Traitement rapide de grandes parcelles.','Fast treatment of large plots.','معالجة سريعة للقطع الكبيرة.','pulverisation.jpg',70,'day',0,3),
('l4','location','location','Kit d’irrigation goutte-à-goutte (1 ha)','Drip irrigation kit (1 ha)','طقم ريّ قطرة قطرة (هكتار)','Tuyaux, raccords et arroseurs prêts à poser.','Pipes, fittings and emitters ready to install.','أنابيب، وصلات ورشّاشات جاهزة للتركيب.','irrigation.jpg',35,'day',1,4),
('l5','location','location','Lot d’outillage de jardin','Garden tool set','طقم أدوات جاردينة','Bêches, transplantoirs et petit outillage.','Spades, trowels and small tools.','مجارف، أدوات تشتيل وأدوات صغيرة.','outils.jpg',12,'day',0,5),
('s1','service','service','Réparation de tracteur','Tractor repair','تصليح الجرّار','Diagnostic et réparation sur place par un mécanicien.','On-site diagnosis and repair by a mechanic.','تشخيص وتصليح في عين المكان مع ميكانيكي.','tracteur.jpg',60,'from',0,6),
('s2','service','service','Transport de récolte','Harvest transport','نقل الصابة','Transport de la récolte vers le marché ou le stockage.','Transport of the harvest to market or storage.','نقل الصابة للسوق ولا للتخزين.','tracteur-coucher.jpg',120,'trip',0,7),
('s3','service','service','Traitement phytosanitaire','Crop protection treatment','معالجة النباتات','Pulvérisation par un applicateur qualifié.','Spraying by a qualified applicator.','رشّ من طرف مختصّ.','pulverisation.jpg',45,'ha',1,8),
('s4','service','service','Analyse du sol','Soil analysis','تحليل التربة','Résultats et conseils de fertilisation adaptés à votre parcelle.','Results and fertilisation advice tailored to your plot.','نتائج ونصايح تسميد على قدّ أرضك.','sol.jpg',80,'pc',0,9),
('s5','service','service','Installation d’irrigation','Irrigation installation','تركيب منظومة ريّ','Étude et pose d’un réseau goutte-à-goutte ou aspersion.','Design and installation of drip or sprinkler networks.','دراسة وتركيب شبكة قطرة قطرة ولا رشّ.','irrigation.jpg',300,'from',1,10),
('s6','service','service','Entretien d’outils & petit matériel','Tool & small equipment maintenance','صيانة الأدوات والمعدّات الصغيرة','Affûtage, nettoyage et remise en état.','Sharpening, cleaning and refurbishing.','سنّ، تنظيف وإعادة تأهيل.','outils.jpg',20,'from',0,11),
('m1','market','chimie','Herbicide sélectif 5 L','Selective herbicide 5 L','مبيد أعشاب انتقائي 5 لتر','Contre les mauvaises herbes des cultures céréalières.','Against weeds in cereal crops.','ضدّ الأعشاب الضارّة في الحبوب.','engrais.jpg',62,'pc',0,12),
('m2','market','chimie','Fongicide à base de cuivre 1 kg','Copper fungicide 1 kg','مبيد فطريات بالنحاس 1 كغ','Protection contre le mildiou et les maladies fongiques.','Protection against mildew and fungal diseases.','حماية من المرض الفطري.','nutriments.jpg',48,'pc',0,13),
('m3','market','chimie','Insecticide 1 L','Insecticide 1 L','مبيد حشرات 1 لتر','Traitement contre les insectes ravageurs.','Treatment against insect pests.','معالجة ضدّ الحشرات الضارّة.','engrais.jpg',36,'pc',0,14),
('m4','market','engrais','Engrais NPK 20-20-20 (25 kg)','NPK 20-20-20 fertiliser (25 kg)','سماد NPK 20-20-20 (25 كغ)','Engrais équilibré pour toutes cultures.','Balanced fertiliser for all crops.','سماد متوازن لكل الزراعات.','nutriments.jpg',85,'pc',0,15),
('m5','market','engrais','Compost organique 50 kg','Organic compost 50 kg','سماد عضوي 50 كغ','Améliore la structure et la vie du sol.','Improves soil structure and life.','يحسّن بنية التربة وحياتها.','sol.jpg',28,'pc',0,16),
('m6','market','semences','Collection de 12 sachets de semences potagères','Collection of 12 vegetable seed packets','12 كيس بذور خضر','Tomate, concombre, carotte, laitue et plus.','Tomato, cucumber, carrot, lettuce and more.','طماطم، قرعة، جزر، خسّ وأكثر.','sachets.jpg',38,'pc',1,17),
('m7','market','semences','Semences de blé (sac 25 kg)','Wheat seed (25 kg bag)','بذور قمح (كيس 25 كغ)','Semences sélectionnées pour de bons rendements.','Selected seed for good yields.','بذور مختارة لمردود أحسن.','graines-main.jpg',52,'pc',0,18),
('m8','market','outils','Lot d’outils de jardinage','Gardening tool set','طقم أدوات جاردينة','Pelle, binette, transplantoir et plus.','Shovel, hoe, trowel and more.','مجرفة، معزقة، أدوات تشتيل وأكثر.','outils.jpg',45,'pc',0,19),
('m9','market','outils','Pulvérisateur manuel 5 L + gants','5 L hand sprayer + gloves','رشّاشة يدوية 5 لتر + قفازات','Pour traitements localisés en toute sécurité.','For safe localised treatments.','لمعالجات صغيرة بأمان.','engrais.jpg',17,'pc',0,20);

-- The admin account is created on first visit of /admin/setup.php (no password stored here).
