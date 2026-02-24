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

The project is split into two folders: `backend` and `frontend`. You will need to run two separate terminal windows to serve both.

### 1. Setting up the Backend (Django)

1. **Navigate to the root directory:**
   ```bash
   cd software
   ```

2. **Activate the Virtual Environment:**
   *(Assuming the environment is named `venv`)*
   - On **Windows**:
     ```powershell
     .\venv\Scripts\Activate.ps1
     ```
   - On **Mac/Linux**:
     ```bash
     source venv/bin/activate
     ```

3. **Install Dependencies:**
   ```bash
   pip install django djangorestframework django-cors-headers pymongo pyjwt python-dotenv
   ```

4. **Start the Django Development Server:**
   ```bash
   cd backend
   python manage.py runserver
   ```
   *The API will be available at `http://localhost:8000/`*

### 2. Setting up the Frontend (React Vite)

Open a **new, separate terminal window**.

1. **Navigate to the frontend directory:**
   ```bash
   cd software/frontend
   ```

2. **Install Node Modules:**
   ```bash
   npm install
   ```

3. **Start the Vite Development Server:**
   ```bash
   npm run dev
   ```
   *The React app will be available at `http://localhost:5173/`*

---

## 🧪 Testing the Application (Demo Accounts)

This project has been seeded with demo users. 
Go to `http://localhost:5173/login` in your browser and try logging in.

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

