import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { getTeacherTimetable, setClassOff, setClassRevoke, addClass, getNotifications, getClassTimetable } from '../services/api';
import TimetableGrid from '../components/TimetableGrid';
import NotificationPanel from '../components/NotificationPanel';
import AddClassModal from '../components/AddClassModal';

export default function TeacherDashboard() {
    const [timetable, setTimetable] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [isNotifOpen, setIsNotifOpen] = useState(false);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isSelectingSlot, setIsSelectingSlot] = useState(false);
    const [selectedSubjectToAdd, setSelectedSubjectToAdd] = useState(null);
    const [classTimetable, setClassTimetable] = useState([]);

    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const navigate = useNavigate();
    const timetableRef = useRef(null);

    useEffect(() => {
        fetchData();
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
            const res = await getTeacherTimetable();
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

    const handleActionClick = async (action, id) => {
        try {
            if (action === 'off') {
                await setClassOff(id);
            } else if (action === 'revoke') {
                await setClassRevoke(id);
            }
            fetchTimetable();
        } catch (err) {
            console.error(err);
            alert('Action failed');
        }
    };

    const handleLogout = () => {
        localStorage.clear();
        navigate('/login');
    };

    const handleSelectSubjectToAdd = async (subject) => {
        setSelectedSubjectToAdd(subject);
        setIsSelectingSlot(true);
        try {
            const res = await getClassTimetable(subject.branch, subject.semester);
            setClassTimetable(res.data);
        } catch (err) {
            console.error('Failed to load class timetable', err);
        }
    };

    const handleCellSelectForAdd = async (day, start_time, end_time) => {
        if (!selectedSubjectToAdd) return;

        try {
            await addClass({
                ...selectedSubjectToAdd,
                day,
                start_time,
                end_time
            });
            setIsSelectingSlot(false);
            setSelectedSubjectToAdd(null);
            setClassTimetable([]);
            fetchTimetable();
            alert('Extra class added successfully!');
        } catch (err) {
            console.error(err);
            alert('Failed to add class');
        }
    };

    const downloadPDF = async () => {
        const element = timetableRef.current;
        if (!element) return;

        const canvas = await html2canvas(element, {
            scale: 2,
            backgroundColor: '#0f172a',
            windowWidth: element.scrollWidth
        });
        const imgData = canvas.toDataURL('image/png');

        const pdf = new jsPDF('landscape', 'pt', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth() - 40;
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

        pdf.text(`${user.name} - Teaching Schedule`, 20, 30);
        pdf.addImage(imgData, 'PNG', 20, 50, pdfWidth, pdfHeight);
        pdf.save('Teacher_Schedule.pdf');
    };

    return (
        <div className="dashboard-layout">
            <header className="header">
                <div className="header-left">
                    <h2>Welcome, Prof. {user.name}</h2>
                    <span className="welcome-text">ID: {user.teacher_id}</span>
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
                    <h3>
                        Your Teaching Schedule
                        {isSelectingSlot && <span style={{ color: 'var(--success-color)', marginLeft: '1rem', fontSize: '0.9rem' }}> (Select a green slot to assign class)</span>}
                    </h3>
                    <button
                        className="btn-primary"
                        onClick={() => isSelectingSlot ? setIsSelectingSlot(false) : setIsAddModalOpen(true)}
                    >
                        {isSelectingSlot ? 'Cancel Selection' : '+ Add Extra Class'}
                    </button>
                </div>

                <TimetableGrid
                    data={timetable}
                    classData={classTimetable}
                    role="teacher"
                    onActionClick={handleActionClick}
                    selectable={isSelectingSlot}
                    onCellSelect={handleCellSelectForAdd}
                />
            </main>

            <AddClassModal
                isOpen={isAddModalOpen}
                onClose={() => setIsAddModalOpen(false)}
                onSelectSubject={handleSelectSubjectToAdd}
            />
        </div>
    );
}
