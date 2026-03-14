# Student Management System

A full-stack web application designed for managing student details, academic subjects, and their marks. The project features separate portals to accommodate different sets of tasks efficiently, utilizing a React frontend, an Express.js backend, and a PostgreSQL database.

## Project Structure
This repository combines two core components:
- `student-backend/`: The Node.js Express API that connects securely to the PostgreSQL backend database.
- `student-frontend/`: A dynamic React user interface constructed to securely handle student information pipelines and administrative panels.

## 🌟 Key Features

### Frontend (React.js)
- **Student Data Management:** Interface to view, insert, edit, and safely delete student profiles dynamically.
- **Admin Portal (`/admin`):** Administer broader configurations, such as adding new academic subjects into the system.
- **Marks Tracking:** Securely post new exam marks or update existing grades by cross-referencing available students and tracking tables.
- **Routing Module:** Built cleanly utilizing `react-router-dom` to support deep linking capabilities.

### Backend (Express.js & PostgreSQL)
- **Secured API Hub:** Complete REST API supporting end-to-end CRUD operations spanning multiple tables.
- **Advanced Querying Setup:** Secure implementation of SQL queries with `pg` module parameters to circumvent SQL injections. Includes deep SQL `JOIN` functionalities to aggregate subject tracking lists across students.
- **Environment Driven Settings:** Implements `dotenv` variables for strict isolation of DB authentication strings.
- **Universal CORS Allowlist:** Ready for robust integration between the separate service ports (Frontend `3000` mapped to Backend `5000`).

## 📡 API Endpoints Summary

Base URL corresponds to the Node development environment (e.g. `http://localhost:5000`).

| Request Method | Endpoint | Description |
|-----------|--------------------|--------------------------------------------|
| `GET` | `/students` | Retrieves a basic list of all students |
| `POST` | `/students` | Enrolls and creates a new student record |
| `PUT` | `/students/:id` | Updates specific student demographic details |
| `DELETE` | `/students/:id` | Removes a specific student from the database |
| `GET` | `/subjects` | Fetches a list of all assigned subjects |
| `POST` | `/subjects` | Registers a new subject into the academic curriculum |
| `GET` | `/students-with-marks`| Pulls down deeply-joined records (Students <> Subjects <> Marks) |
| `POST` | `/add-marks` | Inserts or updates academic marks for a student's particular subject |

## 🛠 Tech Stack
- **Frontend:** React, React Router 7, Axios
- **Backend:** Node.js, Express, `pg` (PostgreSQL Client)
- **Database:** PostgreSQL

## 💻 Setup & Installation 

### Prerequisites
- Install **Node.js**
- Have **PostgreSQL** running locally

### Database Setup
Ensure you spin up a PostgreSQL database and create the expected tables schema (`students`, `subjects`, and `student_marks`).

### Backend Integration
1. Navigate into the backend repository sub-folder:
   ```bash
   cd student-backend
   ```
2. Unpack core NPM dependencies via installation:
   ```bash
   npm install
   ```
3. Generate a `.env` file containing local DB credentials mirroring this arrangement:
   ```env
   DB_USER=your_postgres_username
   DB_HOST=localhost
   DB_NAME=your_postgres_db_name
   DB_PASSWORD=your_db_password
   DB_PORT=5432
   ```
4. Begin running the Node server environment securely:
   ```bash
   node index.js
   ```
   *(Running on http://localhost:5000)*

### Frontend Interface
1. Traverse straight into the UI repository sub-folder:
   ```bash
   cd student-frontend
   ```
2. Unpack the interface dependencies precisely:
   ```bash
   npm install
   ```
3. Build and launch the React compiler for live-development debugging:
   ```bash
   npm start
   ```
   *(Running on http://localhost:3000)*

(.env)
DB_USER=postgres
DB_PASSWORD=1212
DB_HOST=localhost
DB_PORT=5432
DB_NAME=student_db
