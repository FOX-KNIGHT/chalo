'use client';

import React, { useState } from 'react';
import { Plus, Trash2, GripVertical, MapPin, Clock } from 'lucide-react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import styles from './TripPlanner.module.css';

interface Activity {
    id: string;
    title: string;
    time: string;
    location: string;
}

interface DayPlan {
    day: number;
    activities: Activity[];
}

export const TripPlanner = () => {
    const [days, setDays] = useState<DayPlan[]>([
        { day: 1, activities: [] },
        { day: 2, activities: [] },
        { day: 3, activities: [] }
    ]);

    const [newActivity, setNewActivity] = useState({ title: '', time: '', location: '' });
    const [selectedDay, setSelectedDay] = useState(1);
    const [isAdding, setIsAdding] = useState(false);

    const handleAddActivity = () => {
        if (!newActivity.title) return;

        const activity: Activity = {
            id: Math.random().toString(36).substr(2, 9),
            ...newActivity
        };

        setDays(prev => prev.map(d => {
            if (d.day === selectedDay) {
                return { ...d, activities: [...d.activities, activity] };
            }
            return d;
        }));

        setNewActivity({ title: '', time: '', location: '' });
        setIsAdding(false);
    };

    const handleDeleteActivity = (dayNum: number, activityId: string) => {
        setDays(prev => prev.map(d => {
            if (d.day === dayNum) {
                return { ...d, activities: d.activities.filter(a => a.id !== activityId) };
            }
            return d;
        }));
    };

    return (
        <div className={styles.planner}>
            <div className={styles.sidebar}>
                <h3 className={styles.sidebarTitle}>Itinerary</h3>
                <div className={styles.dayList}>
                    {days.map(day => (
                        <button
                            key={day.day}
                            className={`${styles.dayButton} ${selectedDay === day.day ? styles.activeDay : ''}`}
                            onClick={() => setSelectedDay(day.day)}
                        >
                            Day {day.day}
                            <span className={styles.activityCount}>{day.activities.length} items</span>
                        </button>
                    ))}
                    <Button variant="ghost" size="sm" className={styles.addDayBtn} onClick={() => setDays(prev => [...prev, { day: prev.length + 1, activities: [] }])}>
                        + Add Day
                    </Button>
                </div>
            </div>

            <div className={styles.mainContent}>
                <div className={styles.dayHeader}>
                    <h2>Day {selectedDay}</h2>
                    <Button size="sm" onClick={() => setIsAdding(true)} leftIcon={<Plus size={16} />}>
                        Add Activity
                    </Button>
                </div>

                <div className={styles.activityList}>
                    {days.find(d => d.day === selectedDay)?.activities.length === 0 && !isAdding && (
                        <div className={styles.emptyState}>
                            <p>No activities planned for this day yet.</p>
                            <Button variant="outline" size="sm" onClick={() => setIsAdding(true)}>Start Planning</Button>
                        </div>
                    )}

                    {days.find(d => d.day === selectedDay)?.activities.map((activity) => (
                        <Card key={activity.id} className={styles.activityCard}>
                            <div className={styles.dragHandle}><GripVertical size={20} /></div>
                            <div className={styles.activityInfo}>
                                <h4 className={styles.activityTitle}>{activity.title}</h4>
                                <div className={styles.activityMeta}>
                                    {activity.time && <span className={styles.metaItem}><Clock size={14} /> {activity.time}</span>}
                                    {activity.location && <span className={styles.metaItem}><MapPin size={14} /> {activity.location}</span>}
                                </div>
                            </div>
                            <button
                                className={styles.deleteBtn}
                                onClick={() => handleDeleteActivity(selectedDay, activity.id)}
                                aria-label="Delete activity"
                            >
                                <Trash2 size={18} />
                            </button>
                        </Card>
                    ))}

                    {isAdding && (
                        <Card className={styles.addForm}>
                            <input
                                className={styles.input}
                                placeholder="Activity Name (e.g. Visit Taj Mahal)"
                                value={newActivity.title}
                                onChange={e => setNewActivity({ ...newActivity, title: e.target.value })}
                                autoFocus
                            />
                            <div className={styles.formRow}>
                                <input
                                    className={styles.input}
                                    placeholder="Time (e.g. 10:00 AM)"
                                    value={newActivity.time}
                                    onChange={e => setNewActivity({ ...newActivity, time: e.target.value })}
                                />
                                <input
                                    className={styles.input}
                                    placeholder="Location"
                                    value={newActivity.location}
                                    onChange={e => setNewActivity({ ...newActivity, location: e.target.value })}
                                />
                            </div>
                            <div className={styles.formActions}>
                                <Button size="sm" onClick={handleAddActivity}>Save</Button>
                                <Button variant="ghost" size="sm" onClick={() => setIsAdding(false)}>Cancel</Button>
                            </div>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    );
};
