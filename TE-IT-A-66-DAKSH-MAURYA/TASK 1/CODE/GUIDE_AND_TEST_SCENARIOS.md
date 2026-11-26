# Task 1: Student Registration Form (HTML5 & CSS3) — Execution & Testing Guide

## 1. Objective
Develop a semantic HTML5 student registration form styled in a clean **White, Blue, and Green** theme containing:
- Student Name, Roll Number, Email ID, Contact Number, Date of Birth, Gender, Department, and Submit/Reset buttons.

## 2. How to Run & Examine
1. Navigate to `TE-IT-A-66-DAKSH-MAURYA/TASK 1/CODE/`.
2. Double-click `index.html` to open it in Google Chrome, Microsoft Edge, or Firefox (or use VS Code **Live Server**).
3. Inspect the page using `Ctrl + Shift + I` (DevTools) to verify semantic HTML5 tags (`<header>`, `<main>`, `<form>`, `<footer>`) and responsive CSS Grid layout.

## 3. Test Scenarios, Test Data & Expected Outcomes

| Scenario ID | Test Case Description | Input Test Data | Expected Outcome |
| :--- | :--- | :--- | :--- |
| **TC-01** | **Valid Complete Submission** | Name: `Maurya Daksh R`, Roll: `66`, Email: `daksh66@college.edu.in`, Contact: `9876543210`, DOB: `2005-08-15`, Gender: `Male`, Dept: `IT` | HTML5 validation passes cleanly and submits the form without errors. |
| **TC-02** | **Empty Mandatory Fields** | Leave `Student Full Name` blank and click **Submit Registration** | Browser blocks submission and shows native HTML5 tooltip: *"Please fill out this field."* |
| **TC-03** | **Invalid Email Format** | Email: `daksh.maurya.college.in` (missing `@`) | Browser highlights Email box and displays: *"Please include an '@' in the email address."* |
| **TC-04** | **Invalid Contact Number (< 10 digits)** | Contact: `98765` | Browser blocks submission due to `pattern="[0-9]{10}"` mismatch. |
| **TC-05** | **Reset Button Functionality** | Fill all fields with sample data, then click **Reset Form** | All text inputs, date picker, radio buttons, and department dropdown immediately clear back to default empty state. |
| **TC-06** | **Mobile Responsiveness** | Resize browser width below `600px` | Two-column form grid collapses cleanly into a single-column vertical layout. |

## 4. Screenshot Checklist for `PRINT OUT` Folder
1. Screenshot of the clean, empty registration form on initial load.
2. Screenshot showing filled details (`Maurya Daksh R`, Roll `66`, `IT`).
3. Screenshot showing HTML5 validation tooltip on an invalid email or empty field.
