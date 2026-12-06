-- Run this ONLY if you already imported the first version of database.sql (adds the community feature).
USE agrilink_db;
ALTER TABLE users ADD COLUMN is_expert TINYINT(1) NOT NULL DEFAULT 0 AFTER password_hash;
ALTER TABLE users ADD COLUMN expert_title VARCHAR(120) NULL AFTER is_expert;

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
