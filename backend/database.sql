CREATE DATABASE medrelief;
USE medrelief;
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    password VARCHAR(255),
    role VARCHAR(20)
);
CREATE TABLE IF NOT EXISTS equipment (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(100),
    category VARCHAR(100),
    item_condition VARCHAR(50),
    description TEXT,
    status VARCHAR(20)
);
CREATE TABLE IF NOT EXISTS ngo_codes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    ngo_name VARCHAR(100),
    secret_code VARCHAR(100) 
);
INSERT INTO ngo_codes
(ngo_name,secret_code)
VALUES
('Helping Hands','HH2026'),
('Care Foundation','CF2026'),
('Health Connect','HC2026');
CREATE TABLE requests (
    id INT AUTO_INCREMENT PRIMARY KEY,
    equipment_id INT,
    requester_name VARCHAR(100),
    requester_email VARCHAR(100),
    request_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(20) DEFAULT 'Pending'
);
CREATE TABLE IF NOT EXISTS donations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    donor_name VARCHAR(100),
    donor_email VARCHAR(100),
    equipment_id INT,
    donation_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE IF NOT EXISTS notifications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_email VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  notification_type VARCHAR(50) NOT NULL,
  related_id INT DEFAULT NULL,
  is_read TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
