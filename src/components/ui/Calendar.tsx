'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './Calendar.module.css';

interface CalendarProps {
    selectedStartDate?: Date;
    selectedEndDate?: Date;
    onDateSelect?: (date: Date) => void;
    onRangeSelect?: (startDate: Date, endDate: Date) => void;
    mode?: 'single' | 'range';
    minDate?: Date;
}

export const Calendar: React.FC<CalendarProps> = ({
    selectedStartDate,
    selectedEndDate,
    onDateSelect,
    onRangeSelect,
    mode = 'range',
    minDate = new Date()
}) => {
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [rangeStart, setRangeStart] = useState<Date | null>(selectedStartDate || null);
    const [rangeEnd, setRangeEnd] = useState<Date | null>(selectedEndDate || null);

    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];

    const daysInMonth = (date: Date) => {
        return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
    };

    const firstDayOfMonth = (date: Date) => {
        return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
    };

    const handlePrevMonth = () => {
        setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
    };

    const handleNextMonth = () => {
        setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
    };

    const handleDateClick = (day: number) => {
        const clickedDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);

        if (clickedDate < minDate) return;

        if (mode === 'single') {
            onDateSelect?.(clickedDate);
        } else {
            // Range mode
            if (!rangeStart || (rangeStart && rangeEnd)) {
                // Start new range
                setRangeStart(clickedDate);
                setRangeEnd(null);
            } else {
                // Complete range
                if (clickedDate < rangeStart) {
                    setRangeEnd(rangeStart);
                    setRangeStart(clickedDate);
                    onRangeSelect?.(clickedDate, rangeStart);
                } else {
                    setRangeEnd(clickedDate);
                    onRangeSelect?.(rangeStart, clickedDate);
                }
            }
        }
    };

    const isDateInRange = (day: number) => {
        if (!rangeStart || !rangeEnd) return false;
        const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
        return date >= rangeStart && date <= rangeEnd;
    };

    const isDateSelected = (day: number) => {
        const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
        const dateStr = date.toDateString();
        return dateStr === rangeStart?.toDateString() || dateStr === rangeEnd?.toDateString();
    };

    const isDateDisabled = (day: number) => {
        const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
        return date < minDate;
    };

    const renderDays = () => {
        const days = [];
        const totalDays = daysInMonth(currentMonth);
        const firstDay = firstDayOfMonth(currentMonth);

        // Empty cells for days before month starts
        for (let i = 0; i < firstDay; i++) {
            days.push(<div key={`empty-${i}`} className={styles.emptyDay} />);
        }

        // Actual days
        for (let day = 1; day <= totalDays; day++) {
            const isDisabled = isDateDisabled(day);
            const isSelected = isDateSelected(day);
            const isInRange = isDateInRange(day);

            days.push(
                <button
                    key={day}
                    className={`${styles.day} ${isSelected ? styles.selected : ''} ${isInRange ? styles.inRange : ''} ${isDisabled ? styles.disabled : ''}`}
                    onClick={() => handleDateClick(day)}
                    disabled={isDisabled}
                >
                    {day}
                </button>
            );
        }

        return days;
    };

    return (
        <div className={styles.calendar}>
            <div className={styles.header}>
                <button className={styles.navButton} onClick={handlePrevMonth} aria-label="Previous month">
                    <ChevronLeft size={20} />
                </button>
                <h3 className={styles.monthYear}>
                    {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
                </h3>
                <button className={styles.navButton} onClick={handleNextMonth} aria-label="Next month">
                    <ChevronRight size={20} />
                </button>
            </div>

            <div className={styles.weekdays}>
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className={styles.weekday}>{day}</div>
                ))}
            </div>

            <div className={styles.days}>
                {renderDays()}
            </div>

            {mode === 'range' && rangeStart && rangeEnd && (
                <div className={styles.selectedRange}>
                    <span>{rangeStart.toLocaleDateString()} - {rangeEnd.toLocaleDateString()}</span>
                </div>
            )}
        </div>
    );
};
