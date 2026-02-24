from rest_framework import serializers

class StudentSerializer(serializers.Serializer):
    _id = serializers.CharField(required=False)
    name = serializers.CharField()
    roll_number = serializers.CharField()
    mobile_number = serializers.CharField()
    branch = serializers.CharField()
    semester = serializers.IntegerField()

class TeacherSerializer(serializers.Serializer):
    _id = serializers.CharField(required=False)
    name = serializers.CharField()
    teacher_id = serializers.CharField()
    mobile_number = serializers.CharField()
    subjects_teaching = serializers.ListField(child=serializers.CharField(), required=False)

class SubjectSerializer(serializers.Serializer):
    _id = serializers.CharField(required=False)
    subject_name = serializers.CharField()
    subject_code = serializers.CharField()
    teacher_id = serializers.CharField()
    branch = serializers.CharField()
    semester = serializers.IntegerField()

class TimetableSerializer(serializers.Serializer):
    _id = serializers.CharField(required=False)
    branch = serializers.CharField()
    semester = serializers.IntegerField()
    day = serializers.CharField()  # Mon - Fri
    start_time = serializers.CharField() # e.g., '9:00'
    end_time = serializers.CharField() # e.g., '10:00'
    subject_code = serializers.CharField()
    subject_name = serializers.CharField()
    teacher_name = serializers.CharField()
    class_type = serializers.CharField() # 'lecture' or 'lab'
    status = serializers.CharField() # 'active' or 'off'

class NotificationSerializer(serializers.Serializer):
    _id = serializers.CharField(required=False)
    user_id = serializers.CharField() # Can be roll_number or teacher_id
    role = serializers.CharField() # 'student' or 'teacher'
    message = serializers.CharField()
    timestamp = serializers.DateTimeField(required=False)
    read_status = serializers.BooleanField(default=False)
