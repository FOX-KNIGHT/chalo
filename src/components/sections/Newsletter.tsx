'use client';

import React from 'react';
import { Button } from '../ui/Button';
import styles from './Newsletter.module.css';

export const Newsletter = () => {
    return (
        <section className={styles.section}>
            <div className="container">
                <div className={styles.content}>
                    <h2 className={styles.title}>Join the Adventure</h2>
                    <p className={styles.subtitle}>
                        Get the latest travel tips, destination guides, and exclusive offers delivered to your inbox.
                    </p>
                    <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
                        <input
                            type="email"
                            placeholder="Enter your email address"
                            className={styles.input}
                            required
                        />
                        <Button variant="secondary" size="lg">Subscribe</Button>
                    </form>
                    <p className={styles.disclaimer}>
                        We respect your privacy. Unsubscribe at any time.
                    </p>
                </div>
            </div>
        </section>
    );
};
