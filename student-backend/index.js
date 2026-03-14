const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT,
});

// CREATE student
app.post("/students", async (req, res) => {
    try {
        const { name, email, age, number } = req.body;

        const result = await pool.query(
            "INSERT INTO students (name, email, age, number) VALUES ($1, $2, $3, $4) RETURNING *",
            [name, email, age, number]
        );

        res.json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
    }
});

// GET all students (basic)
app.get("/students", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM students");
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
    }
});

// GET all subjects
app.get("/subjects", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM subjects");
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
    }
});

// CREATE subject
app.post("/subjects", async (req, res) => {
    try {
        const { subject_name } = req.body;
        const result = await pool.query(
            "INSERT INTO subjects (subject_name) VALUES ($1) RETURNING *",
            [subject_name]
        );
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
    }
});

// GET students with subjects & marks
app.get("/students-with-marks", async (req, res) => {
    try {
        const result = await pool.query(`
      SELECT s.id, s.name, s.email, s.age, s.number,
             sub.id as subject_id,
             sub.subject_name,
             sm.marks
      FROM students s
      LEFT JOIN student_marks sm ON s.id = sm.student_id
      LEFT JOIN subjects sub ON sm.subject_id = sub.id
      ORDER BY s.id;
    `);

        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
    }
});

// ADD marks for student (Update if exists, Insert if new)
app.post("/add-marks", async (req, res) => {
    try {
        const { student_id, subject_id, marks } = req.body;

        // Check if marks entry already exists
        const check = await pool.query(
            "SELECT * FROM student_marks WHERE student_id = $1 AND subject_id = $2",
            [student_id, subject_id]
        );

        if (check.rows.length > 0) {
            // Update existing marks
            const update = await pool.query(
                "UPDATE student_marks SET marks = $1 WHERE student_id = $2 AND subject_id = $3 RETURNING *",
                [marks, student_id, subject_id]
            );
            res.json(update.rows[0]);
        } else {
            // Insert new marks
            const insert = await pool.query(
                "INSERT INTO student_marks (student_id, subject_id, marks) VALUES ($1, $2, $3) RETURNING *",
                [student_id, subject_id, marks]
            );
            res.json(insert.rows[0]);
        }
    } catch (err) {
        console.error(err.message);
    }
});

// UPDATE student
app.put("/students/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, age, number } = req.body;

        const result = await pool.query(
            "UPDATE students SET name=$1, email=$2, age=$3, number=$4 WHERE id=$5 RETURNING *",
            [name, email, age, number, id]
        );

        res.json(result.rows[0]);
    } catch (err) {
        console.error(err.message);
    }
});

// DELETE student
app.delete("/students/:id", async (req, res) => {
    try {
        const { id } = req.params;
        await pool.query("DELETE FROM students WHERE id=$1", [id]);
        res.json("Deleted Successfully");
    } catch (err) {
        console.error(err.message);
    }
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
