import React from 'react';
import { CreditCard, Lock } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import styles from './PaymentPlaceholder.module.css';

export const PaymentPlaceholder = ({ onPay }: { onPay: () => void }) => {
    return (
        <Card className={styles.card}>
            <div className={styles.header}>
                <h3 className={styles.title}>Payment Details</h3>
                <div className={styles.secureBadge}>
                    <Lock size={14} />
                    <span>Secure SSL</span>
                </div>
            </div>

            <div className={styles.tabs}>
                <button className={`${styles.tab} ${styles.activeTab}`}>Credit/Debit Card</button>
                <button className={styles.tab}>UPI</button>
                <button className={styles.tab}>Net Banking</button>
            </div>

            <div className={styles.form}>
                <div className={styles.formGroup}>
                    <label className={styles.label}>Card Number</label>
                    <div className={styles.inputWrapper}>
                        <CreditCard className={styles.inputIcon} size={20} />
                        <input type="text" className={styles.input} placeholder="0000 0000 0000 0000" />
                    </div>
                </div>

                <div className={styles.row}>
                    <div className={styles.formGroup}>
                        <label className={styles.label}>Expiry Date</label>
                        <input type="text" className={styles.input} placeholder="MM/YY" />
                    </div>
                    <div className={styles.formGroup}>
                        <label className={styles.label}>CVV</label>
                        <input type="text" className={styles.input} placeholder="123" />
                    </div>
                </div>

                <div className={styles.formGroup}>
                    <label className={styles.label}>Cardholder Name</label>
                    <input type="text" className={styles.input} placeholder="Name on card" />
                </div>

                <Button size="lg" fullWidth onClick={onPay} className={styles.payButton}>
                    Pay Securely
                </Button>

                <p className={styles.disclaimer}>
                    This is a demo payment screen. No actual money will be deducted.
                </p>
            </div>
        </Card>
    );
};
