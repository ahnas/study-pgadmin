
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "../App.css";

function StudentManager() {
    const [students, setStudents] = useState([]);
    const [form, setForm] = useState({
        name: "",
        email: "",
        age: "",
        number: ""
    });

    const [subjects, setSubjects] = useState([]);

    // New State for Assign Marks Section
    const [selectedStudentId, setSelectedStudentId] = useState("");
    const [studentMarksInput, setStudentMarksInput] = useState({});

    const fetchStudents = async () => {
        try {
            const res = await axios.get("http://localhost:5000/students-with-marks");

            const groupedStudents = {};

            res.data.forEach((row) => {
                if (!groupedStudents[row.id]) {
                    groupedStudents[row.id] = {
                        id: row.id,
                        name: row.name,
                        email: row.email,
                        age: row.age,
                        number: row.number,
                        subjects: [],
                        marksMap: {} // Helper for quick lookup
                    };
                }

                if (row.subject_name) {
                    groupedStudents[row.id].subjects.push({
                        id: row.subject_id,
                        subject: row.subject_name,
                        marks: row.marks,
                    });
                    // Store marks in a map for easy pre-filling
                    groupedStudents[row.id].marksMap[row.subject_id] = row.marks;
                }
            });

            setStudents(Object.values(groupedStudents));
        } catch (error) {
            console.error("Error fetching students:", error);
        }
    };

    const fetchSubjects = async () => {
        try {
            const res = await axios.get("http://localhost:5000/subjects");
            setSubjects(res.data);
        } catch (error) {
            console.error("Error fetching subjects:", error);
        }
    };

    useEffect(() => {
        fetchStudents();
        fetchSubjects();
    }, []);

    // Handle Student Selection for Marks
    const handleStudentSelect = (e) => {
        const studentId = e.target.value;
        setSelectedStudentId(studentId);

        if (studentId) {
            const student = students.find((s) => s.id === parseInt(studentId));
            if (student) {
                // Pre-fill marks input with existing marks
                const marks = {};
                subjects.forEach(sub => {
                    marks[sub.id] = student.marksMap[sub.id] || "";
                });
                setStudentMarksInput(marks);
            }
        } else {
            setStudentMarksInput({});
        }
    };

    const handleMarkChange = (subjectId, value) => {
        setStudentMarksInput({
            ...studentMarksInput,
            [subjectId]: value
        });
    };

    // Animation States
    const [showSuccess, setShowSuccess] = useState(false);
    const [showError, setShowError] = useState(false);
    const [successMessage, setSuccessMessage] = useState("Updated Successfully!"); // Dynamic Success Message

    const handleMarksSubmit = async (e) => {
        e.preventDefault();
        if (!selectedStudentId) return;

        try {
            // Create an array of promises to save marks for all subjects in parallel
            const promises = subjects.map(async (sub) => {
                const mark = studentMarksInput[sub.id];
                if (mark !== "" && mark !== undefined) {
                    return axios.post("http://localhost:5000/add-marks", {
                        student_id: selectedStudentId,
                        subject_id: sub.id,
                        marks: mark
                    });
                }
            });

            await Promise.all(promises);

            // SUCCESS ANIMATION
            setSuccessMessage("Marks Updated!");
            setShowSuccess(true);
            setTimeout(() => setShowSuccess(false), 2000);

            setSelectedStudentId("");
            setStudentMarksInput({});
            fetchStudents();
        } catch (error) {
            console.error("Error adding marks:", error);
            // ERROR ANIMATION
            setShowError(true);
            setTimeout(() => setShowError(false), 2000);
        }
    };


    const [editId, setEditId] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.name || !form.email || !form.age || !form.number) return;

        try {
            if (editId) {
                // UPDATE MODE
                await axios.put(`http://localhost:5000/students/${editId}`, form);
                setEditId(null);
                setSuccessMessage("Student Updated!");
            } else {
                // CREATE MODE
                await axios.post("http://localhost:5000/students", form);
                setSuccessMessage("Student Added!");
            }

            setForm({ name: "", email: "", age: "", number: "" });

            // SUCCESS ANIMATION
            setShowSuccess(true);
            setTimeout(() => setShowSuccess(false), 2000);

            fetchStudents();
        } catch (error) {
            console.error("Error saving student:", error);
            // ERROR ANIMATION
            setShowError(true);
            setTimeout(() => setShowError(false), 2000);
        }
    };

    const deleteStudent = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/students/${id}`);
            fetchStudents();
        } catch (error) {
            console.error("Error deleting student:", error);
        }
    };

    const handleEdit = (student) => {
        setEditId(student.id);
        setForm({
            name: student.name,
            email: student.email,
            age: student.age,
            number: student.number
        });
    };

    return (
        <div className="app-container">
            {/* SUCCESS OVERLAY */}
            {showSuccess && (
                <div className="animation-overlay">
                    <div className="success-circle">
                        <svg viewBox="0 0 52 52" className="checkmark">
                            <circle cx="26" cy="26" r="25" fill="none" className="checkmark-circle" />
                            <path fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8" className="checkmark-check" />
                        </svg>
                        <p>{successMessage}</p>
                    </div>
                </div>
            )}

            {/* ERROR OVERLAY */}
            {showError && (
                <div className="animation-overlay">
                    <div className="error-circle">
                        <svg viewBox="0 0 52 52" className="crossmark">
                            <circle cx="26" cy="26" r="25" fill="none" className="crossmark-circle" />
                            <path fill="none" d="M16 16 36 36 M36 16 16 36" className="crossmark-check" />
                        </svg>
                        <p>Failed to Update!</p>
                    </div>
                </div>
            )}

            <header className="app-header">
                <h1>Student Manager</h1>
                <nav>
                    <Link to="/admin" style={{ color: "white", textDecoration: "none", marginLeft: "20px" }}>Admin Panel</Link>
                </nav>
            </header>

            <main className="main-content">
                <section className="left-panel">
                    {/* Add/Edit Student Form */}
                    <div className="card form-card">
                        <h2>{editId ? "Update Student" : "Add New Student"}</h2>
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="name">Full Name</label>
                                <input
                                    id="name"
                                    type="text"
                                    placeholder="Enter full name"
                                    value={form.name}
                                    onChange={(e) =>
                                        setForm({ ...form, name: e.target.value })
                                    }
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="email">Email Address</label>
                                <input
                                    id="email"
                                    type="email"
                                    placeholder="Enter email address"
                                    value={form.email}
                                    onChange={(e) =>
                                        setForm({ ...form, email: e.target.value })
                                    }
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="age">Age</label>
                                <input
                                    id="age"
                                    type="number"
                                    min="1"
                                    max="120"
                                    placeholder="Enter age"
                                    value={form.age}
                                    onChange={(e) =>
                                        setForm({ ...form, age: e.target.value })
                                    }
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="number">Number</label>
                                <input
                                    id="number"
                                    type="number"
                                    min="1"
                                    placeholder="Enter Number"
                                    value={form.number}
                                    onChange={(e) =>
                                        setForm({ ...form, number: e.target.value })
                                    }
                                    required
                                />
                            </div>
                            <button type="submit" className="btn btn-primary">
                                {editId ? "Update Student" : "Add Student"}
                            </button>

                            {editId && (
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    style={{ marginTop: "10px", background: "#6b7280", color: "white" }}
                                    onClick={() => {
                                        setEditId(null);
                                        setForm({ name: "", email: "", age: "", number: "" });
                                    }}
                                >
                                    Cancel Edit
                                </button>
                            )}
                        </form>
                    </div>
                </section>

                <section className="center-panel">
                    <h2>Enrolled Students</h2>
                    <div className="table-container">
                        {students.length === 0 ? (
                            <p className="empty-state">No students enrolled yet.</p>
                        ) : (
                            <table className="student-table">
                                <thead>
                                    <tr>
                                        <th>Name</th>
                                        <th>Email</th>
                                        <th>Age</th>
                                        <th>Number</th>
                                        <th>Subjects & Marks</th>
                                        <th>Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {students.map((student) => (
                                        <tr key={student.id}>
                                            <td data-label="Name">
                                                <div className="student-name">{student.name}</div>
                                            </td>
                                            <td data-label="Email">{student.email}</td>
                                            <td data-label="Age">
                                                <span className="badge badge-age">{student.age} yrs</span>
                                            </td>
                                            <td data-label="Number">{student.number}</td>
                                            <td data-label="Subjects">
                                                {student.subjects.length > 0 ? (
                                                    <div className="subject-tags">
                                                        {student.subjects.map((sub, i) => (
                                                            <span key={i} className="badge badge-subject">
                                                                {sub.subject}: {sub.marks}
                                                            </span>
                                                        ))}
                                                    </div>
                                                ) : (
                                                    <span className="text-muted">–</span>
                                                )}
                                            </td>
                                            <td data-label="Action">
                                                <button
                                                    onClick={() => handleEdit(student)}
                                                    className="btn btn-primary btn-sm"
                                                    style={{ marginRight: "5px", background: "#3b82f6" }}
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => deleteStudent(student.id)}
                                                    className="btn btn-danger btn-sm"
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </section>

                <section className="right-panel">
                    {/* Assign Marks Form */}
                    <div className="card form-card">
                        <h2>Assign Marks</h2>
                        <form onSubmit={handleMarksSubmit}>
                            <div className="form-group">
                                <label htmlFor="studentSelect">Select Student</label>
                                <select
                                    id="studentSelect"
                                    value={selectedStudentId}
                                    onChange={handleStudentSelect}
                                    required
                                    style={{ width: "100%", padding: "0.75rem", borderRadius: "0.5rem", border: "1px solid #e5e7eb" }}
                                >
                                    <option value="">-- Select Student --</option>
                                    {students.map((student) => (
                                        <option key={student.id} value={student.id}>
                                            {student.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {selectedStudentId && (
                                <div className="subject-marks-inputs">
                                    {subjects.map((sub) => (
                                        <div className="form-group" key={sub.id}>
                                            <label htmlFor={`subject-${sub.id}`}>{sub.subject_name}</label>
                                            <input
                                                id={`subject-${sub.id}`}
                                                type="number"
                                                min="0"
                                                max="100"
                                                placeholder={`Enter ${sub.subject_name} marks`}
                                                value={studentMarksInput[sub.id] || ""}
                                                onChange={(e) => handleMarkChange(sub.id, e.target.value)}
                                            />
                                        </div>
                                    ))}

                                    <button type="submit" className="btn btn-primary" style={{ marginTop: "1rem" }}>
                                        Save All Marks
                                    </button>
                                </div>
                            )}

                            {!selectedStudentId && (
                                <p className="text-muted" style={{ textAlign: "center", marginTop: "1rem" }}>
                                    Please select a student to assign marks.
                                </p>
                            )}
                        </form>
                    </div>
                </section>
            </main>
        </div >
    );
}

export default StudentManager;
