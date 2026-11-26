# Task 6: Student Profile Application Using React — Execution & Testing Guide

## 1. Objective
Develop a modular React application composed of **Header**, **StudentDetails**, **Skills**, and **Footer** components where parent `App.js` passes student information down to child components via **React Props**.

## 2. How to Run & Examine
1. Open a terminal inside `TE-IT-A-66-DAKSH-MAURYA/TASK 6/CODE/`.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the React development server:
   ```bash
   npm start
   ```
4. The app opens at `http://localhost:3000`.
5. *(Optional)* Inspect with **React Developer Tools** in Chrome to verify props passed to `<Header />`, `<StudentDetails />`, `<Skills />`, and `<Footer />`.

## 3. Test Scenarios, Test Data & Expected Outcomes

| Scenario ID | Component / Prop Tested | Test Action / Data Change | Expected Outcome |
| :--- | :--- | :--- | :--- |
| **TC-01** | **Initial Props Render** | Run `npm start` with default `studentData` | Header shows `"Student Profile Application"`; StudentDetails renders `Maurya Daksh R`, Roll `66`, `TE-IT-A`; Footer renders matching name and roll number. |
| **TC-02** | **Dynamic StudentDetails Props** | Update `cgpa` in `App.js` from `"8.75 / 10"` to `"9.10 / 10"` and save | UI hot-reloads immediately and displays `9.10 / 10` without modifying `StudentDetails.js`. |
| **TC-03** | **Dynamic Skills Array Prop** | Add `{ name: "Git & GitHub", level: "Advanced" }` to `skillsData` in `App.js` | A new blue/green skill pill automatically renders inside the `Skills` component. |
| **TC-04** | **Responsive Grid Layout** | Resize browser window below `600px` | 2-column student detail cards collapse into a clean 1-column stack. |

## 4. Screenshot Checklist for `PRINT OUT` Folder
1. Screenshot of the browser running `http://localhost:3000` displaying all four React components.
2. Screenshot of VS Code showing `App.js` passing props to `Header`, `StudentDetails`, `Skills`, and `Footer`.
