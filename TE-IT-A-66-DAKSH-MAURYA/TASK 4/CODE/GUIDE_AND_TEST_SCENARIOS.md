# Task 4: To-Do List Using DOM Manipulation — Execution & Testing Guide

## 1. Objective
Develop a dynamic JavaScript To-Do List application using DOM manipulation (`document.createElement`, `appendChild`, event listeners) supporting all 5 CRUD + status operations:
1. Add a new task
2. Display all tasks
3. Delete a task
4. Mark a task as completed
5. Update an existing task

## 2. How to Run & Examine
1. Open `TE-IT-A-66-DAKSH-MAURYA/TASK 4/CODE/index.html` in a web browser.
2. Three sample tasks load initially so you can immediately examine completed vs. pending states.

## 3. Test Scenarios, Test Data & Expected Outcomes

| Scenario ID | Feature Tested | Test Action & Input | Expected DOM Outcome |
| :--- | :--- | :--- | :--- |
| **TC-01** | **Add New Task** | Type `"Prepare PHP MySQL Practical (Task 9)"` and click **+ Add Task** | New white/blue card appends to list; top counter updates to `1 / 4 Completed`. |
| **TC-02** | **Mark Completed** | Click the checkbox next to `"Build JavaScript DOM To-Do List (Task 4)"` | Card turns soft green (`#f0fdf4`), text gets strikethrough, and counter increments to `2 / 4 Completed`. |
| **TC-03** | **Update / Edit Task** | Click **Edit** on a task, change text to `"Test REST API with Postman & Screenshots"`, and click **Save** | Inline `<input>` replaces text during edit and updates DOM span cleanly upon saving. |
| **TC-04** | **Delete Task** | Click **Delete** on any task row | Task node is immediately removed from the DOM and completion badge updates. |
| **TC-05** | **Filter Views** | Click **Pending** tab, then **Completed** tab | Only matching tasks are rendered in the `<ul>` container. |

## 4. Screenshot Checklist for `PRINT OUT` Folder
1. Screenshot showing a mix of completed (green) and pending (blue) tasks.
2. Screenshot showing a task in **Edit** mode with the inline input box and **Save** button.
