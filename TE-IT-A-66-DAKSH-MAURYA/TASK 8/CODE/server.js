const express = require("express");
const app = express();
const PORT = 5000;

// Middleware to parse incoming JSON payloads
app.use(express.json());

// In-memory Student Records Database
let students = [
  {
    id: 1,
    rollNo: 66,
    name: "Maurya Daksh R",
    department: "Information Technology",
    division: "TE-IT-A",
    email: "daksh.maurya66@college.edu.in"
  },
  {
    id: 2,
    rollNo: 2,
    name: "Agarwal Harsh P",
    department: "Information Technology",
    division: "TE-IT-A",
    email: "harsh.agarwal2@college.edu.in"
  },
  {
    id: 3,
    rollNo: 20,
    name: "Dhawan Taniya D",
    department: "Information Technology",
    division: "TE-IT-A",
    email: "taniya.dhawan20@college.edu.in"
  }
];

// Root health-check route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Student REST API is running",
    author: "Maurya Daksh R (Roll No. 66)",
    endpoints: [
      "GET /api/students",
      "GET /api/students/:id",
      "POST /api/students",
      "PUT /api/students/:id",
      "DELETE /api/students/:id"
    ]
  });
});

// 1. GET – Display all student records
app.get("/api/students", (req, res) => {
  res.status(200).json({
    success: true,
    count: students.length,
    data: students
  });
});

// 2. GET by ID – Display a particular student record
app.get("/api/students/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({
      success: false,
      message: `Student with ID ${id} not found`
    });
  }

  res.status(200).json({
    success: true,
    data: student
  });
});

// 3. POST – Add a new student record
app.post("/api/students", (req, res) => {
  const { rollNo, name, department, division, email } = req.body;

  if (!rollNo || !name || !department || !email) {
    return res.status(400).json({
      success: false,
      message: "Fields rollNo, name, department, and email are required"
    });
  }

  const newId = students.length > 0 ? Math.max(...students.map((s) => s.id)) + 1 : 1;
  const newStudent = {
    id: newId,
    rollNo: Number(rollNo),
    name,
    department,
    division: division || "TE-IT-A",
    email
  };

  students.push(newStudent);

  res.status(201).json({
    success: true,
    message: "Student record added successfully",
    data: newStudent
  });
});

// 4. PUT – Update student details
app.put("/api/students/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  const index = students.findIndex((s) => s.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: `Student with ID ${id} not found`
    });
  }

  const { rollNo, name, department, division, email } = req.body;
  students[index] = {
    ...students[index],
    rollNo: rollNo !== undefined ? Number(rollNo) : students[index].rollNo,
    name: name || students[index].name,
    department: department || students[index].department,
    division: division || students[index].division,
    email: email || students[index].email
  };

  res.status(200).json({
    success: true,
    message: "Student record updated successfully",
    data: students[index]
  });
});

// 5. DELETE – Delete a student record
app.delete("/api/students/:id", (req, res) => {
  const id = parseInt(req.params.id, 10);
  const index = students.findIndex((s) => s.id === id);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: `Student with ID ${id} not found`
    });
  }

  const deletedStudent = students.splice(index, 1)[0];

  res.status(200).json({
    success: true,
    message: "Student record deleted successfully",
    data: deletedStudent
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
