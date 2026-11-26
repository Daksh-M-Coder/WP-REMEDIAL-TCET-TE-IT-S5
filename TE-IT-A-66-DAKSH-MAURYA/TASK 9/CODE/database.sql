-- Create Database
CREATE DATABASE IF NOT EXISTS student_db;
USE student_db;

-- Create Table
CREATE TABLE IF NOT EXISTS students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  roll_no INT NOT NULL UNIQUE,
  student_name VARCHAR(100) NOT NULL,
  email VARCHAR(120) NOT NULL,
  contact VARCHAR(15) NOT NULL,
  department VARCHAR(60) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert Sample Records
INSERT INTO students (roll_no, student_name, email, contact, department) VALUES
(66, 'Maurya Daksh R', 'daksh.maurya66@college.edu.in', '9876543210', 'Information Technology'),
(2, 'Agarwal Harsh P', 'harsh.agarwal2@college.edu.in', '9823456710', 'Information Technology'),
(62, 'Kosta Aditi M', 'aditi.kosta62@college.edu.in', '9812345678', 'Information Technology');
