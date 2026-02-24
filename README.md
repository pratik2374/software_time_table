# Attendance & Timetable Management App

A full-stack web application designed for students and teachers to view personalized schedules, manage extra classes without collisions, and handle real-time timetable updates.

## Tech Stack
- **Backend:** Python, Django, Django REST Framework, MongoDB (PyMongo)
- **Frontend:** React, Vite, Axios
- **External Tools:** html2canvas, jsPDF (for Timetable Export)

---

## ✨ Features
- **Student Dashboard:** Real-time weekly timetable view, dynamic subjects spanning multiple hours, direct PDF export.
- **Teacher Dashboard:** 
  - Off Class / Revoke Class options for immediate cancellation logic.
  - Interactive "Merged View" Grid mapping for plotting Extra Classes to prevent teacher/student collsions.
- **Notification System:** Automatic polling alerts for students when a teacher schedules or cancels a class.

---

## 🚀 Running the Project Locally

The project is split into two folders: `backend` and `frontend`. 

## 🧪 Testing the Application (Demo Accounts)

This project has been seeded with demo users. 
Go to `https://software-time-table.vercel.app/` in your browser and try logging in.

## 👩‍🏫 Teachers Login

| Teacher Name | Login ID (Username) | Password (Mobile) | Subjects Taught |
| :--- | :--- | :--- | :--- |
| **Alice Smith** | `T001` | `9876543210` | CS101 (Data Structures), CS102 (Algorithms) |
| **Bob Jones** | `T002` | `9876543211` | CS201 (Database Management) |
| **Carol White** | `T003` | `9876543212` | EE101 (Basic Electrical), EE102 (Analog Electronics) |
| **David Black** | `T004` | `9876543213` | ME101 (Engineering Mechanics) |
| **Ethan Hunt** | `T005` | `9876543214` | ME201 (Machine Design) |

---

## 👨‍🎓 Students Login

| Student Name | Login ID (Roll No) | Password (Mobile) | Branch | Semester |
| :--- | :--- | :--- | :--- | :--- |
| **John Doe** | `S001` | `1234567890` | Computer Science | 3 |
| **Jane Doe** | `S002` | `1234567891` | Computer Science | 3 |
| **Eve Green** | `S003` | `1234567892` | Electrical Engineering | 1 |
| **Frank Red** | `S004` | `1234567893` | Mechanical Engineering | 1 |
---

