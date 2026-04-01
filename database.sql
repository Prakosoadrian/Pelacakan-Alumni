CREATE DATABASE Pelacakan-Alumni;

USE Pelacakan-Alumni;

CREATE TABLE admin (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50),
    password VARCHAR(255)
);

INSERT INTO admin (username, password)
VALUES ('admin', '12345');

CREATE TABLE alumni (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(100),
    prodi VARCHAR(100),
    tahun INT,
    status VARCHAR(50)
);

CREATE TABLE hasil_tracking (
    id INT AUTO_INCREMENT PRIMARY KEY,
    alumni_id INT,
    sumber VARCHAR(100),
    pekerjaan VARCHAR(100),
    lokasi VARCHAR(100),
    confidence INT,
    FOREIGN KEY (alumni_id) REFERENCES alumni(id)
);