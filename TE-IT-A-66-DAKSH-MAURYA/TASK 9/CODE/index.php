<?php
require_once "db_connect.php";

$message = "";
$msgType = "";
$editMode = false;
$editData = [
    "id" => "",
    "roll_no" => "",
    "student_name" => "",
    "email" => "",
    "contact" => "",
    "department" => "Information Technology"
];

// 1. INSERT Student Record
if (isset($_POST["add_student"])) {
    $roll_no = intval($_POST["roll_no"]);
    $student_name = trim($_POST["student_name"]);
    $email = trim($_POST["email"]);
    $contact = trim($_POST["contact"]);
    $department = trim($_POST["department"]);

    $stmt = $conn->prepare("INSERT INTO students (roll_no, student_name, email, contact, department) VALUES (?, ?, ?, ?, ?)");
    $stmt->bind_param("issss", $roll_no, $student_name, $email, $contact, $department);

    if ($stmt->execute()) {
        $message = "Student record inserted successfully!";
        $msgType = "alert-success";
    } else {
        $message = "Error inserting record: " . $stmt->error;
        $msgType = "alert-error";
    }
    $stmt->close();
}

// 2. DELETE Student Record
if (isset($_GET["delete_id"])) {
    $delete_id = intval($_GET["delete_id"]);
    $stmt = $conn->prepare("DELETE FROM students WHERE id = ?");
    $stmt->bind_param("i", $delete_id);

    if ($stmt->execute()) {
        $message = "Student record deleted successfully!";
        $msgType = "alert-success";
    } else {
        $message = "Error deleting record: " . $stmt->error;
        $msgType = "alert-error";
    }
    $stmt->close();
}

// 3. LOAD Record for Editing
if (isset($_GET["edit_id"])) {
    $edit_id = intval($_GET["edit_id"]);
    $stmt = $conn->prepare("SELECT * FROM students WHERE id = ?");
    $stmt->bind_param("i", $edit_id);
    $stmt->execute();
    $res = $stmt->get_result();
    if ($row = $res->fetch_assoc()) {
        $editMode = true;
        $editData = $row;
    }
    $stmt->close();
}

// 4. UPDATE Student Record
if (isset($_POST["update_student"])) {
    $id = intval($_POST["id"]);
    $roll_no = intval($_POST["roll_no"]);
    $student_name = trim($_POST["student_name"]);
    $email = trim($_POST["email"]);
    $contact = trim($_POST["contact"]);
    $department = trim($_POST["department"]);

    $stmt = $conn->prepare("UPDATE students SET roll_no = ?, student_name = ?, email = ?, contact = ?, department = ? WHERE id = ?");
    $stmt->bind_param("issssi", $roll_no, $student_name, $email, $contact, $department, $id);

    if ($stmt->execute()) {
        $message = "Student record updated successfully!";
        $msgType = "alert-success";
    } else {
        $message = "Error updating record: " . $stmt->error;
        $msgType = "alert-error";
    }
    $stmt->close();
}

// 5. DISPLAY All Student Records
$result = $conn->query("SELECT * FROM students ORDER BY roll_no ASC");
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Task 9 - PHP &amp; MySQL Student Management | TE-IT-A-66</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <div class="container">
    <header class="top-bar">
      <div>
        <h1>Student Management System</h1>
        <p>PHP &amp; MySQL CRUD Application (Database: <strong>student_db</strong> | Table: <strong>students</strong>)</p>
      </div>
      <span class="badge">Task 9 &bull; TE-IT-A-66</span>
    </header>

    <?php if ($message !== ""): ?>
      <div class="alert <?php echo $msgType; ?>">
        <?php echo htmlspecialchars($message); ?>
      </div>
    <?php endif; ?>

    <div class="grid-layout">
      <!-- Insert / Update Form -->
      <section class="card">
        <h2><?php echo $editMode ? "Update Student Record" : "Add New Student"; ?></h2>
        <form method="POST" action="index.php">
          <?php if ($editMode): ?>
            <input type="hidden" name="id" value="<?php echo htmlspecialchars($editData['id']); ?>" />
          <?php endif; ?>

          <div class="form-group">
            <label for="roll_no">Roll Number</label>
            <input type="number" id="roll_no" name="roll_no" value="<?php echo htmlspecialchars($editData['roll_no']); ?>" required />
          </div>

          <div class="form-group">
            <label for="student_name">Student Name</label>
            <input type="text" id="student_name" name="student_name" value="<?php echo htmlspecialchars($editData['student_name']); ?>" required />
          </div>

          <div class="form-group">
            <label for="email">Email ID</label>
            <input type="email" id="email" name="email" value="<?php echo htmlspecialchars($editData['email']); ?>" required />
          </div>

          <div class="form-group">
            <label for="contact">Contact Number</label>
            <input type="text" id="contact" name="contact" maxlength="10" value="<?php echo htmlspecialchars($editData['contact']); ?>" required />
          </div>

          <div class="form-group">
            <label for="department">Department</label>
            <select id="department" name="department" required>
              <?php
              $depts = ["Information Technology", "Computer Engineering", "AI & Data Science", "EXTC"];
              foreach ($depts as $d) {
                  $sel = ($editData["department"] === $d) ? "selected" : "";
                  echo '<option value="' . htmlspecialchars($d) . '" ' . $sel . '>' . htmlspecialchars($d) . '</option>';
              }
              ?>
            </select>
          </div>

          <?php if ($editMode): ?>
            <button type="submit" name="update_student" class="btn btn-blue">Update Student</button>
            <a href="index.php" class="btn btn-cancel">Cancel Edit</a>
          <?php else: ?>
            <button type="submit" name="add_student" class="btn btn-green">Insert Student</button>
          <?php endif; ?>
        </form>
      </section>

      <!-- Display Table -->
      <section class="card">
        <h2>Registered Students (MySQL Records)</h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Roll No</th>
                <th>Name</th>
                <th>Email</th>
                <th>Contact</th>
                <th>Department</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <?php if ($result && $result->num_rows > 0): ?>
                <?php while ($row = $result->fetch_assoc()): ?>
                  <tr>
                    <td><strong><?php echo htmlspecialchars($row["roll_no"]); ?></strong></td>
                    <td><?php echo htmlspecialchars($row["student_name"]); ?></td>
                    <td><?php echo htmlspecialchars($row["email"]); ?></td>
                    <td><?php echo htmlspecialchars($row["contact"]); ?></td>
                    <td><?php echo htmlspecialchars($row["department"]); ?></td>
                    <td class="action-links">
                      <a class="edit-link" href="index.php?edit_id=<?php echo $row['id']; ?>">Edit</a>
                      <a class="del-link" href="index.php?delete_id=<?php echo $row['id']; ?>" onclick="return confirm('Delete this student record?');">Delete</a>
                    </td>
                  </tr>
                <?php endwhile; ?>
              <?php else: ?>
                <tr>
                  <td colspan="6" style="text-align:center; color:#64748b;">No student records found in database.</td>
                </tr>
              <?php endif; ?>
            </tbody>
          </table>
        </div>
      </section>
    </div>

    <footer class="footer">
      Prepared by: <strong>Maurya Daksh R</strong> (Roll No: 66 | TE-IT-A)
    </footer>
  </div>
</body>
</html>
