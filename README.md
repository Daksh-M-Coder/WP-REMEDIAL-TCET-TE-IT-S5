# Web Programming (WP) Remedial — TCET TE-IT (Sem 5)

**Student:** Maurya Daksh R  
**Class / Division:** TE-IT-A  
**Roll Number:** 66  

This repository contains all 9 Web Programming practical tasks under `TE-IT-A-66-DAKSH-MAURYA/`, covering HTML5/CSS3, JavaScript (DOM & Validation), React (Props & Hooks), Node.js/Express.js REST APIs, and PHP/MySQL CRUD applications.

---

## Repository Structure

```text
WP-REMEDIAL-TCET-TE-IT-S5/
├── README.md
└── TE-IT-A-66-DAKSH-MAURYA/
    ├── TASK 1/CODE/   # Student Registration Form (HTML5 & CSS3)
    ├── TASK 2/CODE/   # Responsive Student Profile Webpage (HTML5 & CSS3)
    ├── TASK 3/CODE/   # JavaScript Arithmetic Calculator
    ├── TASK 4/CODE/   # To-Do List Using DOM Manipulation
    ├── TASK 5/CODE/   # Form Validation Using JavaScript
    ├── TASK 6/CODE/   # Student Profile Application Using React (Props)
    ├── TASK 7/CODE/   # Student Attendance Counter Using React (Hooks)
    ├── TASK 8/CODE/   # Student REST API Using Node.js & Express.js
    └── TASK 9/CODE/   # Student Management System Using PHP & MySQL
```

---

## Tasks Overview & Testing Guide

Each task folder includes a dedicated `GUIDE_AND_TEST_SCENARIOS.md` file with detailed test cases, sample inputs, expected outputs, and a screenshot checklist.

### 1. Task 1 — Student Registration Form (HTML5 & CSS3)
- **Path:** `TE-IT-A-66-DAKSH-MAURYA/TASK 1/CODE/`
- **What it does:** Semantic HTML5 registration form (`<header>`, `<main>`, `<form>`, `<footer>`) with responsive CSS Grid layout and native HTML5 validation (required fields, email format, 10-digit contact pattern).
- **How to test:** Open `index.html` directly in any browser (or VS Code Live Server). Test valid submission, empty mandatory fields, invalid email, `< 10` digit contact, Reset button, and mobile responsiveness (`< 600px`).

### 2. Task 2 — Responsive Student Profile Webpage (HTML5 & CSS3)
- **Path:** `TE-IT-A-66-DAKSH-MAURYA/TASK 2/CODE/`
- **What it does:** Responsive student profile page built with CSS Flexbox, CSS Grid, and Media Queries for Desktop (`> 850px`), Tablet (`651px–850px`), and Mobile (`<= 650px`) viewports, plus sticky anchor navigation.
- **How to test:** Open `index.html` in a browser and use DevTools Device Toolbar (`Ctrl + Shift + M`) to verify layout adaptation across `1280px`, `768px`, and `375px` widths.

### 3. Task 3 — JavaScript Calculator
- **Path:** `TE-IT-A-66-DAKSH-MAURYA/TASK 3/CODE/`
- **What it does:** Arithmetic calculator supporting `+`, `-`, `×`, `÷`, and `%` with edge-case handling (divide by zero, modulus by zero, empty inputs) and a recent calculations history log.
- **How to test:** Open `index.html` in a browser and test all 5 operations plus edge cases (`B = 0` for `÷` and `%`, or blank inputs).

### 4. Task 4 — To-Do List Using DOM Manipulation
- **Path:** `TE-IT-A-66-DAKSH-MAURYA/TASK 4/CODE/`
- **What it does:** Dynamic To-Do List using `document.createElement`, `appendChild`, and event listeners supporting Add, Display, Inline Edit/Save, Delete, Completion Toggle, and All/Pending/Completed filter tabs.
- **How to test:** Open `index.html` in a browser and test adding tasks, toggling completion checkboxes, editing inline, deleting tasks, and switching filter tabs.

### 5. Task 5 — Form Validation Using JavaScript
- **Path:** `TE-IT-A-66-DAKSH-MAURYA/TASK 5/CODE/`
- **What it does:** Custom client-side JavaScript validation (`novalidate` form) checking mandatory fields, email regex, 10-digit mobile number (`6-9` start), password length (`>= 8`), and password confirmation match with field-level errors and status banners.
- **How to test:** Open `index.html` in a browser and test blank submission, invalid email, invalid contact, short password, mismatched passwords, and valid registration.

### 6. Task 6 — Student Profile Application Using React (Props)
- **Path:** `TE-IT-A-66-DAKSH-MAURYA/TASK 6/CODE/`
- **What it does:** Modular React app (`Header`, `StudentDetails`, `Skills`, `Footer`) where `App.js` passes student metadata and skills array down to child components via React Props.
- **How to test:**
  ```bash
  cd "TE-IT-A-66-DAKSH-MAURYA/TASK 6/CODE"
  npm install
  npm start
  ```
  Opens at `http://localhost:3000`.

### 7. Task 7 — Student Attendance Counter Using React (Hooks)
- **Path:** `TE-IT-A-66-DAKSH-MAURYA/TASK 7/CODE/`
- **What it does:** React attendance tracker using `useState` and `useEffect` to increment, decrement, and reset attendance (`Total = 40`), dynamically updating eligibility/warning/defaulter banners and the browser tab title.
- **How to test:**
  ```bash
  cd "TE-IT-A-66-DAKSH-MAURYA/TASK 7/CODE"
  npm install
  npm start
  ```
  Opens at `http://localhost:3000`.

### 8. Task 8 — Student REST API Using Node.js & Express.js
- **Path:** `TE-IT-A-66-DAKSH-MAURYA/TASK 8/CODE/`
- **What it does:** Express.js REST API on port `5000` with in-memory student records supporting `GET /api/students`, `GET /api/students/:id`, `POST /api/students`, `PUT /api/students/:id`, and `DELETE /api/students/:id`.
- **How to test (Postman):**
  ```bash
  cd "TE-IT-A-66-DAKSH-MAURYA/TASK 8/CODE"
  npm install
  npm start
  ```
  Use Postman against `http://localhost:5000/api/students` following `GUIDE_AND_TEST_SCENARIOS.md`.

### 9. Task 9 — Student Management System Using PHP & MySQL
- **Path:** `TE-IT-A-66-DAKSH-MAURYA/TASK 9/CODE/`
- **What it does:** PHP & MySQL CRUD web app (`student_db` database, `students` table) using prepared statements (`mysqli`) for inserting, displaying, updating, and deleting student records.
- **How to test (XAMPP):**
  1. Start **Apache** and **MySQL** in XAMPP.
  2. Import/run `database.sql` in **phpMyAdmin**.
  3. Copy `TASK 9/CODE/` to `C:\xampp\htdocs\task9_student_sms\`.
  4. Visit `http://localhost/task9_student_sms/index.php`.
