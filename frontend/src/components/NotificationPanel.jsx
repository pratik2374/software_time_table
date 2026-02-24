import { useState, useEffect } from 'react';
import { getNotifications, markNotificationsRead } from '../services/api';

export default function NotificationPanel({ isOpen, onClose }) {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isOpen) {
            fetchNotifications();
        }
    }, [isOpen]);

    const fetchNotifications = async () => {
        setLoading(true);
        try {
            const res = await getNotifications();
            setNotifications(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const markAsRead = async () => {
        try {
            await markNotificationsRead();
            setNotifications(notifications.map(n => ({ ...n, read_status: true })));
        } catch (err) {
            console.error(err);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="notification-panel">
            <div className="notif-header">
                <h4>Notifications</h4>
                {notifications.some(n => !n.read_status) && (
                    <button onClick={markAsRead}>Mark all read</button>
                )}
            </div>
            <div className="notif-list">
                {loading ? (
                    <div className="notif-item">Loading...</div>
                ) : notifications.length === 0 ? (
                    <div className="notif-item">No notifications</div>
                ) : (
                    notifications.map(n => (
                        <div key={n._id} className={`notif-item ${!n.read_status ? 'unread' : ''}`}>
                            <div>{n.message}</div>
                            <span className="notif-time">{new Date(n.timestamp).toLocaleString()}</span>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
