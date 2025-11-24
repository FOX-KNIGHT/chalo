import React from 'react';
import { Card } from '../ui/Card';
import styles from './BookingSummary.module.css';

interface BookingSummaryProps {
    destination: string;
    dates: string;
    travelers: number;
    basePrice: number;
    tax: number;
    total: number;
}

export const BookingSummary = ({ destination, dates, travelers, basePrice, tax, total }: BookingSummaryProps) => {
    return (
        <Card className={styles.card}>
            <h3 className={styles.title}>Trip Summary</h3>

            <div className={styles.row}>
                <span className={styles.label}>Destination</span>
                <span className={styles.value}>{destination}</span>
            </div>

            <div className={styles.row}>
                <span className={styles.label}>Dates</span>
                <span className={styles.value}>{dates}</span>
            </div>

            <div className={styles.row}>
                <span className={styles.label}>Travelers</span>
                <span className={styles.value}>{travelers} Person(s)</span>
            </div>

            <div className={styles.divider} />

            <div className={styles.row}>
                <span className={styles.label}>Base Price</span>
                <span className={styles.value}>₹{basePrice.toLocaleString()}</span>
            </div>

            <div className={styles.row}>
                <span className={styles.label}>Taxes & Fees</span>
                <span className={styles.value}>₹{tax.toLocaleString()}</span>
            </div>

            <div className={styles.divider} />

            <div className={`${styles.row} ${styles.total}`}>
                <span className={styles.label}>Total</span>
                <span className={styles.value}>₹{total.toLocaleString()}</span>
            </div>
        </Card>
    );
};
