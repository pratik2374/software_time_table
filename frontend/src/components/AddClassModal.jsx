import { useState, useEffect } from 'react';
import { getTeacherSubjects } from '../services/api';

export default function AddClassModal({ isOpen, onClose, onSelectSubject }) {
    const [subjects, setSubjects] = useState([]);
    const [selectedSub, setSelectedSub] = useState(null);

    useEffect(() => {
        if (isOpen) {
            getTeacherSubjects()
                .then(res => setSubjects(res.data))
                .catch(err => console.error(err));
        } else {
            setSelectedSub(null);
        }
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content" style={{ position: 'relative' }}>
                <button
                    onClick={onClose}
                    style={{
                        position: 'absolute',
                        top: '1rem',
                        right: '1rem',
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--text-muted)',
                        fontSize: '1.5rem',
                        cursor: 'pointer',
                        lineHeight: 1
                    }}
                >
                    &times;
                </button>
                <h2 style={{ marginBottom: '0.5rem' }}>Select Subject</h2>

                <p className="modal-description" style={{ marginBottom: '1rem', color: 'var(--text-muted)' }}>
                    Select from your assigned subjects below to view available empty slots on the grid.
                </p>
                <div className="subject-list">
                    {subjects.length === 0 ? <p style={{ color: 'var(--text-muted)' }}>No subjects assigned.</p> : subjects.map(sub => (
                        <div
                            key={sub._id || sub.subject_code}
                            className={`subject-item ${selectedSub?.subject_code === sub.subject_code ? 'selected' : ''}`}
                            onClick={() => setSelectedSub(sub)}
                        >
                            <strong>{sub.subject_name}</strong> ({sub.subject_code}) - {sub.branch}, Sem {sub.semester}
                        </div>
                    ))}
                </div>

                {selectedSub && (
                    <div style={{ marginTop: '1.5rem' }}>
                        <button
                            className="btn-primary"
                            style={{ width: '100%', justifyContent: 'center' }}
                            onClick={() => {
                                onSelectSubject(selectedSub);
                                onClose();
                            }}
                        >
                            Show Grid Slots
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
