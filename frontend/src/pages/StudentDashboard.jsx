import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { getStudentTimetable, getNotifications } from '../services/api';
import TimetableGrid from '../components/TimetableGrid';
import NotificationPanel from '../components/NotificationPanel';

export default function StudentDashboard() {
    const [timetable, setTimetable] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [isNotifOpen, setIsNotifOpen] = useState(false);

    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const navigate = useNavigate();
    const timetableRef = useRef(null);

    useEffect(() => {
        fetchData();
        // In a real app we'd use WebSockets for realtime or poll.
        const interval = setInterval(() => {
            fetchNotificationsCount();
            fetchTimetable();
        }, 10000);

        return () => clearInterval(interval);
    }, []);

    const fetchData = async () => {
        await fetchTimetable();
        await fetchNotificationsCount();
    };

    const fetchTimetable = async () => {
        try {
            const res = await getStudentTimetable();
            setTimetable(res.data);
        } catch (err) {
            console.error('Failed to load timetable', err);
        }
    };

    const fetchNotificationsCount = async () => {
        try {
            const res = await getNotifications();
            const count = res.data.filter(n => !n.read_status).length;
            setUnreadCount(count);
        } catch (err) {
            console.error(err);
        }
    };

    const handleLogout = () => {
        localStorage.clear();
        navigate('/login');
    };

    const downloadPDF = async () => {
        const element = timetableRef.current;
        if (!element) return;

        // Quick hide things for cleaner capture if needed
        const canvas = await html2canvas(element, {
            scale: 2,
            backgroundColor: '#0f172a', // Background color match for Dark Mode
            windowWidth: element.scrollWidth // Ensure we get full scroll
        });
        const imgData = canvas.toDataURL('image/png');

        const pdf = new jsPDF('landscape', 'pt', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth() - 40;
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

        pdf.text(`${user.name} - Timetable (Sem ${user.semester}, ${user.branch})`, 20, 30);
        pdf.addImage(imgData, 'PNG', 20, 50, pdfWidth, pdfHeight);
        pdf.save('Student_Timetable.pdf');
    };

    return (
        <div className="dashboard-layout">
            <header className="header">
                <div className="header-left">
                    <h2>Hello, {user.name}</h2>
                    <span className="welcome-text">{user.branch} | Sem {user.semester}</span>
                </div>
                <div className="header-right">
                    <button className="btn-secondary" onClick={downloadPDF}>
                        <span role="img" aria-label="download">📥</span> Download PDF
                    </button>

                    <div style={{ position: 'relative' }}>
                        <button className="action-icon" onClick={() => setIsNotifOpen(!isNotifOpen)}>
                            🔔 {unreadCount > 0 && <span className="badge">{unreadCount}</span>}
                        </button>
                        <NotificationPanel isOpen={isNotifOpen} onClose={() => setIsNotifOpen(false)} />
                    </div>

                    <button className="logout-btn" onClick={handleLogout}>Logout</button>
                </div>
            </header>

            <main className="main-content" ref={timetableRef}>
                <div className="dashboard-controls">
                    <h3>Your Weekly Schedule</h3>
                </div>
                <TimetableGrid data={timetable} role="student" />
            </main>
        </div>
    );
}
