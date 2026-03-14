
import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import "../App.css";

const Admin = () => {
    const [subjectName, setSubjectName] = useState("");
    const [existingSubjects, setExistingSubjects] = useState([]);
    const [successMessage, setSuccessMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    const fetchSubjects = async () => {
        try {
            const res = await axios.get("http://localhost:5000/subjects");
            setExistingSubjects(res.data);
        } catch (error) {
            console.error("Error fetching subjects:", error);
        }
    };

    useEffect(() => {
        fetchSubjects();
    }, []);

    const handleAddSubject = async (e) => {
        e.preventDefault();
        try {
            await axios.post("http://localhost:5000/subjects", { subject_name: subjectName });
            setSuccessMessage("Subject Added Successfully!");
            setSubjectName("");
            fetchSubjects();
            setTimeout(() => setSuccessMessage(""), 3000);
        } catch (error) {
            setErrorMessage("Failed to add subject.");
            console.error(error);
            setTimeout(() => setErrorMessage(""), 3000);
        }
    };

    return (
        <div className="app-container">
            <header className="app-header">
                <h1>Admin Panel</h1>
                <nav>
                    <Link to="/" style={{ color: "white", textDecoration: "none", marginLeft: "20px" }}>Home</Link>
                </nav>
            </header>

            <main className="main-content" style={{ display: "flex", justifyContent: "center", width: "100%" }}>
                <div className="card form-card" style={{ maxWidth: "500px", width: "100%" }}>
                    <h2>Add New Subject</h2>
                    {successMessage && <p style={{ color: "green" }}>{successMessage}</p>}
                    {errorMessage && <p style={{ color: "red" }}>{errorMessage}</p>}

                    <form onSubmit={handleAddSubject}>
                        <div className="form-group">
                            <label>Subject Name</label>
                            <input
                                type="text"
                                value={subjectName}
                                onChange={(e) => setSubjectName(e.target.value)}
                                required
                                placeholder="Enter subject name"
                            />
                        </div>
                        <button type="submit" className="btn btn-primary">Add Subject</button>
                    </form>

                    <h3 style={{ marginTop: "20px" }}>Existing Subjects</h3>
                    <ul>
                        {existingSubjects.map((sub) => (
                            <li key={sub.id} style={{ padding: "5px 0", borderBottom: "1px solid #eee" }}>
                                {sub.subject_name}
                            </li>
                        ))}
                    </ul>
                </div>
            </main>
        </div>
    );
};

export default Admin;
