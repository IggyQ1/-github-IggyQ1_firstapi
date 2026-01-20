const express = require("express");
const mysql = require("mysql2");
const app = express();

app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "db_quiobo"
});

db.connect((err) => {
  if (err) throw err;
  console.log("MySQL Connected!");
});

// a. Get all student records
app.get("/students", (req, res) => {
  db.query("SELECT * FROM tbl_student", (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
});

// b. Get single student record
app.get("/students/:id", (req, res) => {
  const id = req.params.id;
  db.query("SELECT * FROM tbl_student WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});

// c. Add new student
app.post("/students", (req, res) => {
  const { firstname, lastname, gender, age, course_id, department_id, status } = req.body;

  db.query(
    "INSERT INTO tbl_student (firstname, lastname, gender, age, course_id, department_id, status) VALUES (?, ?, ?, ?, ?, ?, ?)",
    [firstname, lastname, gender, age, course_id, department_id, status],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.json({ message: "Student added successfully!" });
    }
  );
});

// d. Update student information
app.put("/students/:id", (req, res) => {
  const id = req.params.id;
  const { firstname, lastname, gender, age, course_id, department_id, status } = req.body;

  db.query(
    "UPDATE tbl_student SET firstname=?, lastname=?, gender=?, age=?, course_id=?, department_id=?, status=? WHERE id=?",
    [firstname, lastname, gender, age, course_id, department_id, status, id],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.json({ message: "Student updated successfully!" });
    }
  );
});

// e. Update student status only
app.patch("/students/:id/status", (req, res) => {
  const id = req.params.id;
  const { status } = req.body;

  db.query(
    "UPDATE tbl_student SET status=? WHERE id=?",
    [status, id],
    (err, result) => {
      if (err) return res.status(500).send(err);
      res.json({ message: "Status updated successfully!" });
    }
  );
});

// f. Delete student
app.delete("/students/:id", (req, res) => {
  const id = req.params.id;

  db.query("DELETE FROM tbl_student WHERE id=?", [id], (err, result) => {
    if (err) return res.status(500).send(err);
    res.json({ message: "Student deleted successfully!" });
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
