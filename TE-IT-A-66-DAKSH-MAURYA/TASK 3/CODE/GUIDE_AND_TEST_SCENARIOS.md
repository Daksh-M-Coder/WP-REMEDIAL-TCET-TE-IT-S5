# Task 3: JavaScript Calculator — Execution & Testing Guide

## 1. Objective
Develop a JavaScript calculator supporting **Addition (`+`)**, **Subtraction (`-`)**, **Multiplication (`×`)**, **Division (`÷`)**, and **Modulus (`%`)**, including edge-case validation and calculation history.

## 2. How to Run & Examine
1. Open `TE-IT-A-66-DAKSH-MAURYA/TASK 3/CODE/index.html` in a web browser.
2. Enter two numbers in **First Number (A)** and **Second Number (B)** and click any arithmetic operation button.

## 3. Test Scenarios, Test Data & Expected Outcomes

| Scenario ID | Operation | Input A | Input B | Expected Display Output | Expected History Entry |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TC-01** | **Addition** | `45` | `21` | `66` | `45 + 21 = 66` |
| **TC-02** | **Subtraction** | `100` | `34` | `66` | `100 - 34 = 66` |
| **TC-03** | **Multiplication** | `12.5` | `4` | `50` | `12.5 × 4 = 50` |
| **TC-04** | **Division** | `22` | `7` | `3.142857` | `22 ÷ 7 = 3.142857` |
| **TC-05** | **Modulus (Remainder)** | `29` | `5` | `4` | `29 % 5 = 4` |
| **TC-06** | **Division by Zero (Edge Case)** | `50` | `0` | Error in red: `Cannot divide by zero` | Not added to history |
| **TC-07** | **Modulus by Zero (Edge Case)** | `50` | `0` | Error in red: `Cannot perform modulus by zero` | Not added to history |
| **TC-08** | **Empty Input Validation** | *(blank)* | `10` | Error in red: `Enter both numbers` | Not added to history |

## 4. Screenshot Checklist for `PRINT OUT` Folder
1. Screenshot showing a successful Modulus (`%`) or Division operation along with the Recent Calculations log.
2. Screenshot showing the graceful error handling when dividing by `0`.
