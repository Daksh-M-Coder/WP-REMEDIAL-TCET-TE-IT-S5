# Task 9: Student Management System Using PHP and MySQL — Execution & Testing Guide

## 1. Objective
Develop a PHP web application with MySQL database connectivity (`student_db` database, `students` table) using prepared statements to **Insert**, **Display**, **Update**, and **Delete** student records.

## 2. How to Run & Examine (XAMPP / WAMP / LAMP)
1. Start **Apache** and **MySQL** services in your XAMPP Control Panel.
2. Open **phpMyAdmin** (`http://localhost/phpmyadmin`), go to the **SQL** or **Import** tab, and execute `database.sql` from `TASK 9/CODE/`.
   - This creates database `student_db`, table `students`, and inserts 3 initial student records (including **Maurya Daksh R**, Roll `66`).
3. Copy the contents of `TASK 9/CODE/` into your web root folder, e.g.:
   `C:\xampp\htdocs\task9_student_sms\`
4. Open `http://localhost/task9_student_sms/index.php` in your browser.

## 3. Test Scenarios, Test Data & Expected Outcomes

| Scenario ID | CRUD Operation | Test Input / Action | Expected UI & MySQL Database Outcome |
| :--- | :--- | :--- | :--- |
| **TC-01** | **Display Records (`SELECT`)** | Load `index.php` after running `database.sql` | Table renders 3 rows (`Roll 2`, `Roll 62`, `Roll 66 - Maurya Daksh R`) ordered by Roll Number. |
| **TC-02** | **Insert Record (`INSERT`)** | Roll: `64`, Name: `Kothari Rudra J`, Email: `rudra64@college.edu.in`, Contact: `9898989898`, Dept: `Information Technology` -> Click **Insert Student** | Green banner: *"Student record inserted successfully!"*; new row appears in table and in phpMyAdmin `students` table. |
| **TC-03** | **Duplicate Roll Number (Edge Case)** | Try inserting Roll: `66` again | `UNIQUE` constraint triggers error banner: *"Error inserting record: Duplicate entry '66' for key 'roll_no'"*. |
| **TC-04** | **Update Record (`UPDATE`)** | Click **Edit** on Roll `64`, change Contact to `9123456789`, click **Update Student** | Green banner: *"Student record updated successfully!"*; updated phone number reflects immediately in the table. |
| **TC-05** | **Delete Record (`DELETE`)** | Click **Delete** on Roll `64` and confirm browser dialog | Green banner: *"Student record deleted successfully!"*; row is removed from both webpage and MySQL table. |

## 4. Screenshot Checklist for `PRINT OUT` Folder
1. Screenshot of `phpMyAdmin` showing `student_db` database and `students` table structure/data.
2. Screenshot of `index.php` showing the green success banner after **Insert** or **Update**.
3. Screenshot showing the **Edit** form pre-populated with a student's details.
