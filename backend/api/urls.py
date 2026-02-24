from django.urls import path
from .views import (
    StudentLoginView, TeacherLoginView,
    StudentTimetableView, TeacherTimetableView,
    ClassOffView, ClassRevokeView, ClassAddView,
    NotificationListView, NotificationCreateView,
    TeacherSubjectsView, ClassTimetableView
)

urlpatterns = [
    path('login/student/', StudentLoginView.as_view(), name='student-login'),
    path('login/teacher/', TeacherLoginView.as_view(), name='teacher-login'),
    
    path('timetable/student/', StudentTimetableView.as_view(), name='student-timetable'),
    path('timetable/teacher/', TeacherTimetableView.as_view(), name='teacher-timetable'),
    
    path('class/off/', ClassOffView.as_view(), name='class-off'),
    path('class/revoke/', ClassRevokeView.as_view(), name='class-revoke'),
    path('class/add/', ClassAddView.as_view(), name='class-add'),
    
    path('teacher/subjects/', TeacherSubjectsView.as_view(), name='teacher-subjects'),
    path('timetable/class/', ClassTimetableView.as_view(), name='class-timetable'),
    
    path('notifications/', NotificationListView.as_view(), name='notifications-list'),
    path('notifications/create/', NotificationCreateView.as_view(), name='notifications-create'),
]
