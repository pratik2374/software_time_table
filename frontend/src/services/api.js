import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/';

const api = axios.create({
    baseURL: API_URL,
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const loginStudent = (username, password) => api.post('login/student/', { username, password });
export const loginTeacher = (username, password) => api.post('login/teacher/', { username, password });

export const getStudentTimetable = () => api.get('timetable/student/');
export const getTeacherTimetable = () => api.get('timetable/teacher/');

export const getNotifications = () => api.get('notifications/');
export const markNotificationsRead = () => api.post('notifications/');

export const getTeacherSubjects = () => api.get('teacher/subjects/');
export const getClassTimetable = (branch, semester) => api.get(`timetable/class/?branch=${branch}&semester=${semester}`);

export const setClassOff = (timetable_id) => api.post('class/off/', { timetable_id });
export const setClassRevoke = (timetable_id) => api.post('class/revoke/', { timetable_id });
export const addClass = (data) => api.post('class/add/', data);

export default api;
