# Attendance & Timetable Management App

A full-stack web application designed for students and teachers to view personalized schedules, manage extra classes without collisions, and handle real-time timetable updates.

## Tech Stack
- **Backend:** Python, Django, Django REST Framework, MongoDB (PyMongo)
- **Frontend:** React, Vite, Axios
- **External Tools:** html2canvas, jsPDF (for Timetable Export)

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

### 🧑‍🎓 Student Login
| Username | Password   | Role    |
|----------|------------|---------|
| `S001`   | `12345678` | Student |

### 👨‍🏫 Teacher Login
| Username | Password     | Role    |
|----------|--------------|---------|
| `T001`   | `9876543210` | Teacher |

---

## ✨ Features
- **Student Dashboard:** Real-time weekly timetable view, dynamic subjects spanning multiple hours, direct PDF export.
- **Teacher Dashboard:** 
  - Off Class / Revoke Class options for immediate cancellation logic.
  - Interactive "Merged View" Grid mapping for plotting Extra Classes to prevent teacher/student collsions.
- **Notification System:** Automatic polling alerts for students when a teacher schedules or cancels a class.
