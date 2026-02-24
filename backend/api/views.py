import datetime
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from bson import ObjectId
from .mongodb import get_collection
from .auth import generate_jwt, JWTAuthentication
from .serializers import StudentSerializer, TeacherSerializer, TimetableSerializer, NotificationSerializer

class StudentLoginView(APIView):
    def post(self, request):
        roll_number = request.data.get('username')
        mobile_number = request.data.get('password')
        
        student_coll = get_collection('Students')
        student = student_coll.find_one({'roll_number': roll_number, 'mobile_number': mobile_number})
        
        if student:
            student['_id'] = str(student['_id'])
            token = generate_jwt(student, 'student')
            return Response({'token': token, 'user': StudentSerializer(student).data})
        return Response({'error': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)

class TeacherLoginView(APIView):
    def post(self, request):
        teacher_id = request.data.get('username')
        mobile_number = request.data.get('password')
        
        teacher_coll = get_collection('Teachers')
        teacher = teacher_coll.find_one({'teacher_id': teacher_id, 'mobile_number': mobile_number})
        
        if teacher:
            teacher['_id'] = str(teacher['_id'])
            token = generate_jwt(teacher, 'teacher')
            return Response({'token': token, 'user': TeacherSerializer(teacher).data})
        return Response({'error': 'Invalid credentials'}, status=status.HTTP_401_UNAUTHORIZED)

class StudentTimetableView(APIView):
    authentication_classes = [JWTAuthentication]

    def get(self, request):
        if request.user.role != 'student':
            return Response({'error': 'Unauthorized'}, status=status.HTTP_403_FORBIDDEN)
            
        student_coll = get_collection('Students')
        student = student_coll.find_one({'roll_number': request.user.user_id})
        
        if not student:
            return Response({'error': 'Student not found'}, status=status.HTTP_404_NOT_FOUND)
            
        timetable_coll = get_collection('Timetable')
        timetable = list(timetable_coll.find({'branch': student['branch'], 'semester': student['semester']}))
        
        for t in timetable:
            t['_id'] = str(t['_id'])
            
        return Response(TimetableSerializer(timetable, many=True).data)

class TeacherTimetableView(APIView):
    authentication_classes = [JWTAuthentication]

    def get(self, request):
        if request.user.role != 'teacher':
            return Response({'error': 'Unauthorized'}, status=status.HTTP_403_FORBIDDEN)
            
        teacher_coll = get_collection('Teachers')
        teacher = teacher_coll.find_one({'teacher_id': request.user.user_id})
        
        if not teacher:
            return Response({'error': 'Teacher not found'}, status=status.HTTP_404_NOT_FOUND)
            
        timetable_coll = get_collection('Timetable')
        timetable = list(timetable_coll.find({'teacher_name': teacher['name']}))
        
        for t in timetable:
            t['_id'] = str(t['_id'])
            
        return Response(TimetableSerializer(timetable, many=True).data)

def create_notification(user_id, role, message):
    notif_coll = get_collection('Notifications')
    notif = {
        'user_id': user_id,
        'role': role,
        'message': message,
        'timestamp': datetime.datetime.utcnow(),
        'read_status': False
    }
    notif_coll.insert_one(notif)


class ClassOffView(APIView):
    authentication_classes = [JWTAuthentication]

    def post(self, request):
        if request.user.role != 'teacher':
            return Response({'error': 'Unauthorized'}, status=status.HTTP_403_FORBIDDEN)
            
        timetable_id = request.data.get('timetable_id')
        timetable_coll = get_collection('Timetable')
        
        try:
            result = timetable_coll.update_one({'_id': ObjectId(timetable_id)}, {'$set': {'status': 'off'}})
            if result.modified_count == 1:
                t = timetable_coll.find_one({'_id': ObjectId(timetable_id)})
                # Notify students
                student_coll = get_collection('Students')
                students = student_coll.find({'branch': t['branch'], 'semester': t['semester']})
                for s in students:
                    create_notification(s['roll_number'], 'student', f"{t['subject_name']} class at {t['start_time']} on {t['day']} is OFF")
                return Response({'success': True})
            return Response({'error': 'Not found or unchanged'}, status=status.HTTP_400_BAD_REQUEST)
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)

class ClassRevokeView(APIView):
    authentication_classes = [JWTAuthentication]

    def post(self, request):
        if request.user.role != 'teacher':
            return Response({'error': 'Unauthorized'}, status=status.HTTP_403_FORBIDDEN)
            
        timetable_id = request.data.get('timetable_id')
        timetable_coll = get_collection('Timetable')
        
        try:
            result = timetable_coll.update_one({'_id': ObjectId(timetable_id)}, {'$set': {'status': 'active'}})
            if result.modified_count == 1:
                t = timetable_coll.find_one({'_id': ObjectId(timetable_id)})
                # Notify students
                student_coll = get_collection('Students')
                students = list(student_coll.find({'branch': t['branch'], 'semester': t['semester']}))
                for s in students:
                    create_notification(s['roll_number'], 'student', f"{t['subject_name']} class at {t['start_time']} on {t['day']} is RESTORED")
                return Response({'success': True})
            return Response({'error': 'Not found or unchanged'}, status=status.HTTP_400_BAD_REQUEST)
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)

class ClassAddView(APIView):
    authentication_classes = [JWTAuthentication]

    def post(self, request):
        if request.user.role != 'teacher':
            return Response({'error': 'Unauthorized'}, status=status.HTTP_403_FORBIDDEN)
            
        data = request.data
        timetable_coll = get_collection('Timetable')
        
        # Determine the name of the teacher
        teacher_coll = get_collection('Teachers')
        teacher = teacher_coll.find_one({'teacher_id': request.user.user_id})
        
        new_class = {
            'branch': data['branch'],
            'semester': int(data['semester']),
            'day': data['day'],
            'start_time': data['start_time'],
            'end_time': data['end_time'],
            'subject_code': data['subject_code'],
            'subject_name': data['subject_name'],
            'teacher_name': teacher['name'],
            'class_type': data.get('class_type', 'lecture'),
            'status': 'active'
        }
        
        result = timetable_coll.insert_one(new_class)
        
        # Notify
        student_coll = get_collection('Students')
        students = list(student_coll.find({'branch': data['branch'], 'semester': int(data['semester'])}))
        for s in students:
            create_notification(s['roll_number'], 'student', f"Extra {data['subject_name']} class added at {data['start_time']} on {data['day']}")
            
        return Response({'success': True, 'inserted_id': str(result.inserted_id)})

class NotificationListView(APIView):
    authentication_classes = [JWTAuthentication]

    def get(self, request):
        notif_coll = get_collection('Notifications')
        notifs = list(notif_coll.find({'user_id': request.user.user_id, 'role': request.user.role}).sort('timestamp', -1))
        
        for n in notifs:
            n['_id'] = str(n['_id'])
            
        return Response(NotificationSerializer(notifs, many=True).data)

    def post(self, request):
        # Mark all as read (using POST as PUT might be overkill in simple UI hooks)
        notif_coll = get_collection('Notifications')
        notif_coll.update_many({'user_id': request.user.user_id, 'role': request.user.role}, {'$set': {'read_status': True}})
        return Response({'success': True})

class NotificationCreateView(APIView):
    def post(self, request):
        create_notification(request.data['user_id'], request.data['role'], request.data['message'])
        return Response({'success': True})

class TeacherSubjectsView(APIView):
    authentication_classes = [JWTAuthentication]
    def get(self, request):
        if request.user.role != 'teacher':
            return Response({'error': 'Unauthorized'}, status=status.HTTP_403_FORBIDDEN)
        subjects = list(get_collection('Subjects').find({'teacher_id': request.user.user_id}))
        for s in subjects:
            s['_id'] = str(s['_id'])
        return Response(subjects)

class ClassTimetableView(APIView):
    authentication_classes = [JWTAuthentication]
    def get(self, request):
        branch = request.query_params.get('branch')
        semester = request.query_params.get('semester')
        if not branch or not semester:
            return Response({'error': 'Missing parameters'}, status=status.HTTP_400_BAD_REQUEST)
        
        timetable = list(get_collection('Timetable').find({'branch': branch, 'semester': int(semester)}))
        for t in timetable:
            t['_id'] = str(t['_id'])
        return Response(timetable)
