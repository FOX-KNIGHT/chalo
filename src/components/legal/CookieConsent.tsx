'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '../ui/Button';
import { X } from 'lucide-react';
import styles from './CookieConsent.module.css';

export const CookieConsent = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem('cookie-consent');
        if (!consent) {
            setIsVisible(true);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem('cookie-consent', 'accepted');
        setIsVisible(false);
    };

    const handleDecline = () => {
        localStorage.setItem('cookie-consent', 'declined');
        setIsVisible(false);
    };

    if (!isVisible) return null;

    return (
        <div className={styles.banner}>
            <div className="container">
                <div className={styles.content}>
                    <div className={styles.text}>
                        <p className={styles.title}>We value your privacy</p>
                        <p className={styles.description}>
                            We use cookies to enhance your browsing experience, serve personalized ads or content, and analyze our traffic. By clicking "Accept All", you consent to our use of cookies.
                        </p>
                    </div>
                    <div className={styles.actions}>
                        <Button variant="outline" size="sm" onClick={handleDecline}>Decline</Button>
                        <Button size="sm" onClick={handleAccept}>Accept All</Button>
                        <button className={styles.closeBtn} onClick={handleDecline} aria-label="Close">
                            <X size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};
