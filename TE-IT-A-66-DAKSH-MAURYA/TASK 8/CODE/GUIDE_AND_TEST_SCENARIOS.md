# Task 8: Student REST API Using Node.js and Express.js — Execution & Postman Testing Guide

## 1. Objective
Build a RESTful API using **Node.js** and **Express.js** supporting `GET`, `GET by ID`, `POST`, `PUT`, and `DELETE` endpoints for managing student records, and verify all endpoints in **Postman**.

## 2. How to Run & Examine
1. Open a terminal in `TE-IT-A-66-DAKSH-MAURYA/TASK 8/CODE/`.
2. Install Express:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   npm start
   ```
4. The API listens on `http://localhost:5000`. Open **Postman** to test each route below.

## 3. Postman Test Scenarios, JSON Payloads & Expected Outcomes

### Scenario 1: `GET` All Student Records
- **Method & URL:** `GET http://localhost:5000/api/students`
- **Body:** None
- **Expected Status:** `200 OK`
- **Expected JSON Outcome:**
  ```json
  {
    "success": true,
    "count": 3,
    "data": [
      {
        "id": 1,
        "rollNo": 66,
        "name": "Maurya Daksh R",
        "department": "Information Technology",
        "division": "TE-IT-A",
        "email": "daksh.maurya66@college.edu.in"
      }
    ]
  }
  ```

### Scenario 2: `GET` Student Record by ID
- **Method & URL:** `GET http://localhost:5000/api/students/1`
- **Expected Status:** `200 OK` — Returns record for **Maurya Daksh R (Roll No: 66)**.
- **Negative Test (`GET http://localhost:5000/api/students/999`):** Returns `404 Not Found` with `"message": "Student with ID 999 not found"`.

### Scenario 3: `POST` Add a New Student Record
- **Method & URL:** `POST http://localhost:5000/api/students`
- **Headers:** `Content-Type: application/json`
- **Raw JSON Body:**
  ```json
  {
    "rollNo": 62,
    "name": "Kosta Aditi M",
    "department": "Information Technology",
    "division": "TE-IT-A",
    "email": "aditi.kosta62@college.edu.in"
  }
  ```
- **Expected Status:** `201 Created` — Returns newly created student object with `"id": 4`.
- **Negative Test (Missing required field like `email`):** Returns `400 Bad Request`.

### Scenario 4: `PUT` Update Existing Student Record
- **Method & URL:** `PUT http://localhost:5000/api/students/4`
- **Headers:** `Content-Type: application/json`
- **Raw JSON Body:**
  ```json
  {
    "email": "kosta.aditi.it@college.edu.in",
    "division": "TE-IT-A"
  }
  ```
- **Expected Status:** `200 OK` — Returns updated student record with new email.

### Scenario 5: `DELETE` Student Record
- **Method & URL:** `DELETE http://localhost:5000/api/students/4`
- **Expected Status:** `200 OK` — Returns `"message": "Student record deleted successfully"` along with the deleted record.

## 4. Screenshot Checklist for `PRINT OUT` Folder
Capture Postman screenshots (showing Method, URL, Request Body, Status Code, and JSON Response) for:
1. `GET /api/students`
2. `GET /api/students/1`
3. `POST /api/students`
4. `PUT /api/students/4`
5. `DELETE /api/students/4`
