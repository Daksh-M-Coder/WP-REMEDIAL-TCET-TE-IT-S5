# Task 5: Form Validation Using JavaScript — Execution & Testing Guide

## 1. Objective
Implement client-side form validation using JavaScript (`novalidate` HTML form controlled via custom JS rules) to verify:
- Mandatory fields
- Email format regex
- 10-digit Contact Number format
- Password length (`>= 8` characters) & confirmation match
- Dynamic field-level error messages and global success/failure banners

## 2. How to Run & Examine
1. Open `TE-IT-A-66-DAKSH-MAURYA/TASK 5/CODE/index.html` in a browser.
2. Test both invalid inputs and valid inputs using the test cases below.

## 3. Test Scenarios, Test Data & Expected Outcomes

| Scenario ID | Validation Rule | Input Test Data | Expected Outcome |
| :--- | :--- | :--- | :--- |
| **TC-01** | **All Empty Mandatory Fields** | Leave all inputs blank and click **Validate & Register** | Red banner appears at top; every field shows red border and specific mandatory error text. |
| **TC-02** | **Invalid Email Format** | Email: `daksh66@college` (missing TLD `.com`/`.in`) | Email field turns red with message: *"Enter a valid email format (e.g., name@domain.com)."* |
| **TC-03** | **Invalid Contact Number** | Contact: `123456789` (9 digits / doesn't start with 6–9) | Contact field shows error: *"Enter a valid 10-digit mobile number starting with 6-9."* |
| **TC-04** | **Short Password (< 8 chars)** | Password: `pass123` (7 characters) | Password field shows error: *"Password must be at least 8 characters long."* |
| **TC-05** | **Password Mismatch** | Password: `Daksh@2026`, Confirm: `Daksh@2025` | Confirm Password field shows error: *"Passwords do not match."* |
| **TC-06** | **Valid Registration** | Name: `Maurya Daksh R`, Roll: `66`, Contact: `9876543210`, Email: `daksh.maurya66@college.edu.in`, Pass: `Daksh@2026`, Confirm: `Daksh@2026` | All fields get green valid borders; green banner displays: *"Success! Registration validated for Maurya Daksh R (Roll No: 66)."* |

## 4. Screenshot Checklist for `PRINT OUT` Folder
1. Screenshot showing validation error messages for invalid email, short password, and invalid phone number.
2. Screenshot showing the green success banner after all fields pass validation.
