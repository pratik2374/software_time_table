import React from 'react';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const TIME_SLOTS = ['9-10', '10-11', '11-12', '12-1', '1-2', '2-3', '3-4', '4-5'];

export default function TimetableGrid({ data, role, onActionClick, selectable, onCellSelect, classData = [] }) {
    // Helpers
    const getClassForSlot = (day, time) => {
        return data.find(c => c.day === day && c.start_time === time);
    };

    const isSecondHourOfLab = (day, time) => {
        // If there's a lab starting in the previous slot
        const prevIndex = TIME_SLOTS.indexOf(time) - 1;
        if (prevIndex >= 0) {
            const prevTime = TIME_SLOTS[prevIndex];
            const prevClass = getClassForSlot(day, prevTime);
            return prevClass && prevClass.class_type === 'lab';
        }
        return false;
    };

    const getSlotEndTime = (start_time) => {
        // A hacky function for the custom slot "end_time" matching. 
        // We can map start_time to appropriate end_time based on class_type.
        return start_time;
    }

    return (
        <div className="timetable-wrapper">
            <table className="timetable">
                <thead>
                    <tr>
                        <th>DAY / TIME</th>
                        {TIME_SLOTS.map(t => <th key={t}>{t}</th>)}
                    </tr>
                </thead>
                <tbody>
                    {DAYS.map(day => (
                        <tr key={day}>
                            <td className="time-col">{day}</td>
                            {TIME_SLOTS.map((time, index) => {
                                // If it's the second hour of a lab, skip rendering td because previous td has colSpan=2
                                if (isSecondHourOfLab(day, time)) return null;

                                const tClass = getClassForSlot(day, time);
                                const isLab = tClass && tClass.class_type === 'lab';
                                const tClassOff = tClass && tClass.status === 'off';
                                const teacherActuallyBusy = tClass && !tClassOff;

                                let classBusyWithAnything = false;
                                let clashingTargetClass = null;

                                if (classData && classData.length > 0) {
                                    clashingTargetClass = classData.find(cd => cd.day === day && cd.start_time === time && cd.status !== 'off');
                                    const prevIndex = TIME_SLOTS.indexOf(time) - 1;
                                    let classBusyPrevLab = false;
                                    if (prevIndex >= 0) {
                                        const prevTime = TIME_SLOTS[prevIndex];
                                        const prevClass = classData.find(cd => cd.day === day && cd.start_time === prevTime);
                                        if (prevClass && prevClass.class_type === 'lab' && prevClass.status !== 'off') {
                                            classBusyPrevLab = true;
                                            clashingTargetClass = prevClass; // Carry over lab for display
                                        }
                                    }
                                    classBusyWithAnything = !!clashingTargetClass || classBusyPrevLab;
                                }

                                if (selectable) {
                                    if (teacherActuallyBusy) {
                                        return (
                                            <td key={time} colSpan={isLab ? 2 : 1}>
                                                <div className="cell-content cell-off" style={{ opacity: 0.6 }}>
                                                    <div className="subject-name">{tClass.subject_name}</div>
                                                    <div className="subject-code" style={{ color: 'var(--danger-color)', marginTop: '0.2rem' }}>Your Schedule Busy</div>
                                                </div>
                                            </td>
                                        );
                                    }

                                    if (classBusyWithAnything) {
                                        return (
                                            <td key={time} className="cell-off">
                                                <div className="cell-content" style={{ fontSize: '0.85rem', color: 'var(--danger-color)', border: '1px dashed var(--danger-color)', justifyContent: 'center' }}>
                                                    <strong>Students Busy</strong>
                                                    <div style={{ fontSize: '0.75rem', marginTop: '0.3rem', opacity: 0.8 }}>{clashingTargetClass?.subject_name}</div>
                                                </div>
                                            </td>
                                        );
                                    }

                                    return (
                                        <td
                                            key={time}
                                            className="cell-selectable"
                                            onClick={() => onCellSelect(day, time, TIME_SLOTS[index + 1] || '5-6')}
                                        >
                                            <div className="cell-content">Select Slot</div>
                                        </td>
                                    );
                                }

                                // Normal display mode
                                if (!tClass) {
                                    return <td key={time}></td>;
                                }

                                return (
                                    <td key={time} colSpan={isLab ? 2 : 1}>
                                        <div className={`cell-content ${tClassOff ? 'cell-off' : 'cell-active'}`}>
                                            <div className="subject-name">{tClass.subject_name}</div>
                                            <div className="subject-code">{tClass.subject_code}</div>

                                            {role === 'student' ? (
                                                <div className="teacher-name">{tClass.teacher_name}</div>
                                            ) : (
                                                <div className="teacher-name">{tClass.branch} - Sem {tClass.semester}</div>
                                            )}

                                            {role === 'teacher' && (
                                                <div className="hover-actions">
                                                    {tClassOff ? (
                                                        <button className="action-btn btn-revoke" onClick={() => onActionClick('revoke', tClass._id)}>Revoke</button>
                                                    ) : (
                                                        <button className="action-btn btn-off" onClick={() => onActionClick('off', tClass._id)}>Off Class</button>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </td>
                                );
                            })}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
