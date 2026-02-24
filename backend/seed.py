import os
import django
from pymongo import MongoClient

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
django.setup()

from django.conf import settings

def seed_db():
    client = MongoClient(settings.MONGO_URI)
    db = client[settings.MONGO_DB_NAME]
    
    # Drop existing collections completely
    db.Students.drop()
    db.Teachers.drop()
    db.Subjects.drop()
    db.Timetable.drop()
    db.Notifications.drop()

    print("Cleared existing collections.")

    # Seed Teachers
    db.Teachers.insert_many([
        {"name": "Alice Smith", "teacher_id": "T001", "mobile_number": "9876543210", "subjects_teaching": ["CS101", "CS102"]},
        {"name": "Bob Jones", "teacher_id": "T002", "mobile_number": "9876543211", "subjects_teaching": ["CS201"]},
        {"name": "Carol White", "teacher_id": "T003", "mobile_number": "9876543212", "subjects_teaching": ["EE101", "EE102"]},
        {"name": "David Black", "teacher_id": "T004", "mobile_number": "9876543213", "subjects_teaching": ["ME101"]},
        {"name": "Ethan Hunt", "teacher_id": "T005", "mobile_number": "9876543214", "subjects_teaching": ["ME201"]},
    ])

    # Seed Students
    db.Students.insert_many([
        {"name": "John Doe", "roll_number": "S001", "mobile_number": "1234567890", "branch": "Computer Science", "semester": 3},
        {"name": "Jane Doe", "roll_number": "S002", "mobile_number": "1234567891", "branch": "Computer Science", "semester": 3},
        {"name": "Eve Green", "roll_number": "S003", "mobile_number": "1234567892", "branch": "Electrical Engineering", "semester": 1},
        {"name": "Frank Red", "roll_number": "S004", "mobile_number": "1234567893", "branch": "Mechanical Engineering", "semester": 1},
    ])

    # Seed Subjects
    db.Subjects.insert_many([
        {"subject_name": "Data Structures", "subject_code": "CS101", "teacher_id": "T001", "branch": "Computer Science", "semester": 3},
        {"subject_name": "Algorithms", "subject_code": "CS102", "teacher_id": "T001", "branch": "Computer Science", "semester": 3},
        {"subject_name": "Database Management", "subject_code": "CS201", "teacher_id": "T002", "branch": "Computer Science", "semester": 3},
        {"subject_name": "Basic Electrical", "subject_code": "EE101", "teacher_id": "T003", "branch": "Electrical Engineering", "semester": 1},
        {"subject_name": "Analog Electronics", "subject_code": "EE102", "teacher_id": "T003", "branch": "Electrical Engineering", "semester": 3},
        {"subject_name": "Engineering Mechanics", "subject_code": "ME101", "teacher_id": "T004", "branch": "Mechanical Engineering", "semester": 1},
        {"subject_name": "Machine Design", "subject_code": "ME201", "teacher_id": "T005", "branch": "Mechanical Engineering", "semester": 1},
    ])

    # Seed Timetable
    db.Timetable.insert_many([
        {
            "branch": "Computer Science", "semester": 3, "day": "Monday",
            "start_time": "9-10", "end_time": "10-11",
            "subject_code": "CS101", "subject_name": "Data Structures",
            "teacher_name": "Alice Smith", "class_type": "lecture", "status": "active"
        },
        {
            "branch": "Computer Science", "semester": 3, "day": "Tuesday",
            "start_time": "10-11", "end_time": "11-12",
            "subject_code": "CS102", "subject_name": "Algorithms",
            "teacher_name": "Alice Smith", "class_type": "lecture", "status": "active"
        },
        {
            "branch": "Computer Science", "semester": 3, "day": "Wednesday",
            "start_time": "11-12", "end_time": "1-2", # 2 hour lab
            "subject_code": "CS201", "subject_name": "Database Management",
            "teacher_name": "Bob Jones", "class_type": "lab", "status": "active"
        },
        {
            "branch": "Electrical Engineering", "semester": 1, "day": "Thursday",
            "start_time": "9-10", "end_time": "10-11",
            "subject_code": "EE101", "subject_name": "Basic Electrical",
            "teacher_name": "Carol White", "class_type": "lecture", "status": "active"
        },
        {
            "branch": "Mechanical Engineering", "semester": 1, "day": "Friday",
            "start_time": "10-11", "end_time": "11-12",
            "subject_code": "ME101", "subject_name": "Engineering Mechanics",
            "teacher_name": "David Black", "class_type": "lecture", "status": "active"
        },
        {
            "branch": "Mechanical Engineering", "semester": 1, "day": "Thursday",
            "start_time": "2-3", "end_time": "3-4",
            "subject_code": "ME201", "subject_name": "Machine Design",
            "teacher_name": "Ethan Hunt", "class_type": "lecture", "status": "active"
        }
    ])

    print("Seeded new collections!")

if __name__ == '__main__':
    seed_db()
