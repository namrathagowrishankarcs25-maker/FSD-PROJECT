CREATE DATABASE medrelief;
USE medrelief;
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100) UNIQUE,
    password VARCHAR(255),
    role VARCHAR(20)
);
CREATE TABLE equipment (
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
