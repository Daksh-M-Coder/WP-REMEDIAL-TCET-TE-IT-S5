# Task 7: Student Attendance Counter Using React Hooks — Execution & Testing Guide

## 1. Objective
Develop a React application utilizing `useState` and `useEffect` hooks to increment, decrement, and reset a student's attendance count while dynamically updating the attendance status and browser tab title.

## 2. How to Run & Examine
1. Open a terminal inside `TE-IT-A-66-DAKSH-MAURYA/TASK 7/CODE/`.
2. Install packages and launch:
   ```bash
   npm install
   npm start
   ```
3. Open `http://localhost:3000`. Notice how `useEffect` immediately computes the initial status (`30 / 40 = 75.0%`) and updates both the banner and the browser tab title.

## 3. Test Scenarios, Test Data & Expected Outcomes

| Scenario ID | Action Performed | Attendance Count (`Total = 40`) | Expected `useEffect` Status Banner | Expected Browser Tab Title |
| :--- | :--- | :--- | :--- | :--- |
| **TC-01** | **Initial Load** | `30` (`75.0%`) | Green banner: `Eligible for Exam (75.0% Attendance — Good Standing)` | `Attendance: 30/40 (75%)` |
| **TC-02** | **Increment (+ Mark Present)** | Click **+ Mark Present** twice (`32`) | Green banner updates to `80.0% Attendance — Good Standing`; timestamp refreshes | `Attendance: 32/40 (80%)` |
| **TC-03** | **Decrement to Warning Zone** | Click **− Mark Absent** until count reaches `28` (`70.0%`) | Banner switches to Amber Warning: `Warning (70.0% Attendance — Attend Next Lectures)` | `Attendance: 28/40 (70%)` |
| **TC-04** | **Decrement to Defaulter Zone** | Click **− Mark Absent** until count reaches `20` (`50.0%`) | Banner switches to Red Alert: `Defaulter Risk (50.0% Attendance — Below 60%)` | `Attendance: 20/40 (50%)` |
| **TC-05** | **Reset Count** | Click **Reset to 0** | Counter becomes `0`; banner updates to `0.0% Attendance — Below 60%` | `Attendance: 0/40 (0%)` |
| **TC-06** | **Lower Bound Guard** | Click **− Mark Absent** when count is already `0` | Count stays safely at `0` (never goes negative) | `Attendance: 0/40 (0%)` |

## 4. Screenshot Checklist for `PRINT OUT` Folder
1. Screenshot showing **Eligible for Exam** (`>= 75%` green banner).
2. Screenshot showing **Defaulter Risk** (`< 60%` red banner) after decrementing or resetting.
