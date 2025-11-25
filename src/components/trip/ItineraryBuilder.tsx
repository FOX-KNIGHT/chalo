'use client';

import React, { useState } from 'react';
import { Plus, Trash2, Clock, DollarSign } from 'lucide-react';
import { Activity, ItineraryDay, ItineraryActivity } from '@/types/trip';
import { Button } from '../ui/Button';
import styles from './ItineraryBuilder.module.css';

interface ItineraryBuilderProps {
    activities: Activity[];
    onItineraryChange?: (itinerary: ItineraryDay[]) => void;
    numberOfDays?: number;
}

export const ItineraryBuilder: React.FC<ItineraryBuilderProps> = ({
    activities,
    onItineraryChange,
    numberOfDays = 3
}) => {
    const [itinerary, setItinerary] = useState<ItineraryDay[]>(
        Array.from({ length: numberOfDays }, (_, i) => ({
            day: i + 1,
            activities: [],
            notes: ''
        }))
    );

    const [selectedDay, setSelectedDay] = useState(1);

    const addActivityToDay = (activity: Activity, dayNumber: number) => {
        const newItinerary = [...itinerary];
        const dayIndex = dayNumber - 1;

        const newActivity: ItineraryActivity = {
            id: `${Date.now()}-${activity.id}`,
            activityId: activity.id,
            activityName: activity.name,
            startTime: '09:00',
            endTime: '12:00',
            notes: activity.description
        };

        newItinerary[dayIndex].activities.push(newActivity);
        setItinerary(newItinerary);
        onItineraryChange?.(newItinerary);
    };

    const removeActivityFromDay = (dayNumber: number, activityId: string) => {
        const newItinerary = [...itinerary];
        const dayIndex = dayNumber - 1;
        newItinerary[dayIndex].activities = newItinerary[dayIndex].activities.filter(
            a => a.id !== activityId
        );
        setItinerary(newItinerary);
        onItineraryChange?.(newItinerary);
    };

    const updateActivityTime = (dayNumber: number, activityId: string, field: 'startTime' | 'endTime', value: string) => {
        const newItinerary = [...itinerary];
        const dayIndex = dayNumber - 1;
        const activity = newItinerary[dayIndex].activities.find(a => a.id === activityId);
        if (activity) {
            activity[field] = value;
            setItinerary(newItinerary);
            onItineraryChange?.(newItinerary);
        }
    };

    const currentDayItinerary = itinerary[selectedDay - 1];

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h3 className={styles.title}>Build Your Itinerary</h3>
                <p className={styles.subtitle}>Plan your perfect trip day by day</p>
            </div>

            <div className={styles.dayTabs}>
                {itinerary.map((day) => (
                    <button
                        key={day.day}
                        className={`${styles.dayTab} ${selectedDay === day.day ? styles.active : ''}`}
                        onClick={() => setSelectedDay(day.day)}
                    >
                        Day {day.day}
                        {day.activities.length > 0 && (
                            <span className={styles.activityCount}>{day.activities.length}</span>
                        )}
                    </button>
                ))}
            </div>

            <div className={styles.content}>
                <div className={styles.activitiesPanel}>
                    <h4 className={styles.panelTitle}>Available Activities</h4>
                    <div className={styles.activityList}>
                        {activities.map((activity) => (
                            <div key={activity.id} className={styles.activityCard}>
                                <div className={styles.activityInfo}>
                                    <h5 className={styles.activityName}>{activity.name}</h5>
                                    <p className={styles.activityDesc}>{activity.description}</p>
                                    <div className={styles.activityMeta}>
                                        <span className={styles.metaItem}>
                                            <Clock size={14} />
                                            {activity.duration}
                                        </span>
                                        {activity.price && (
                                            <span className={styles.metaItem}>
                                                <DollarSign size={14} />
                                                ₹{activity.price}
                                            </span>
                                        )}
                                        <span className={`${styles.categoryBadge} ${styles[activity.category]}`}>
                                            {activity.category}
                                        </span>
                                    </div>
                                </div>
                                <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => addActivityToDay(activity, selectedDay)}
                                    rightIcon={<Plus size={16} />}
                                >
                                    Add
                                </Button>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={styles.itineraryPanel}>
                    <h4 className={styles.panelTitle}>Day {selectedDay} Schedule</h4>
                    {currentDayItinerary.activities.length === 0 ? (
                        <div className={styles.emptyState}>
                            <p>No activities planned yet</p>
                            <p className={styles.emptyHint}>Add activities from the left panel</p>
                        </div>
                    ) : (
                        <div className={styles.scheduleList}>
                            {currentDayItinerary.activities.map((activity) => (
                                <div key={activity.id} className={styles.scheduleItem}>
                                    <div className={styles.timeInputs}>
                                        <input
                                            type="time"
                                            className={styles.timeInput}
                                            value={activity.startTime}
                                            onChange={(e) => updateActivityTime(selectedDay, activity.id, 'startTime', e.target.value)}
                                        />
                                        <span className={styles.timeSeparator}>-</span>
                                        <input
                                            type="time"
                                            className={styles.timeInput}
                                            value={activity.endTime}
                                            onChange={(e) => updateActivityTime(selectedDay, activity.id, 'endTime', e.target.value)}
                                        />
                                    </div>
                                    <div className={styles.scheduleInfo}>
                                        <h5 className={styles.scheduleName}>{activity.activityName}</h5>
                                        {activity.notes && (
                                            <p className={styles.scheduleNotes}>{activity.notes}</p>
                                        )}
                                    </div>
                                    <button
                                        className={styles.removeButton}
                                        onClick={() => removeActivityFromDay(selectedDay, activity.id)}
                                        aria-label="Remove activity"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
