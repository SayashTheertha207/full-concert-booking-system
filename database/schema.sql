
CREATE DATABASE concert_booking;
USE concert_booking;

CREATE TABLE users(
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(255) UNIQUE,
    password VARCHAR(255),
    role ENUM('admin','user') DEFAULT 'user'
);

CREATE TABLE concerts(
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255),
    venue VARCHAR(255),
    event_date DATETIME,
    price DECIMAL(10,2)
);

CREATE TABLE bookings(
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    concert_id INT,
    tickets INT,
    FOREIGN KEY(user_id) REFERENCES users(id),
    FOREIGN KEY(concert_id) REFERENCES concerts(id)
);
