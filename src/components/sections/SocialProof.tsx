import React from 'react';
import { Star, CheckCircle } from 'lucide-react';
import { Card } from '../ui/Card';
import styles from './SocialProof.module.css';

const testimonials = [
    {
        name: "Ananya Sharma",
        role: "Solo Traveler",
        quote: "Chal Saathi helped me find the perfect travel buddy for my Spiti Valley trip. We're now best friends!",
        rating: 5
    },
    {
        name: "Rahul Verma",
        role: "Backpacker",
        quote: "The safety features gave my parents peace of mind. Highly recommend for students.",
        rating: 5
    },
    {
        name: "Priya & Amit",
        role: "Couple",
        quote: "Found another couple to share a cab to Ladakh. Saved money and made great memories.",
        rating: 5
    }
];

export const SocialProof = () => {
    return (
        <section className={styles.section}>
            <div className="container">
                <div className={styles.header}>
                    <h2 className={styles.title}>Trusted by 10,000+ Travelers</h2>
                    <div className={styles.trustBadges}>
                        <div className={styles.badge}>
                            <CheckCircle size={20} className={styles.badgeIcon} />
                            <span>Aadhar Verified Users</span>
                        </div>
                        <div className={styles.badge}>
                            <CheckCircle size={20} className={styles.badgeIcon} />
                            <span>24/7 Support</span>
                        </div>
                        <div className={styles.badge}>
                            <CheckCircle size={20} className={styles.badgeIcon} />
                            <span>Secure Payments</span>
                        </div>
                    </div>
                </div>

                <div className={styles.grid}>
                    {testimonials.map((t, index) => (
                        <Card key={index} className={styles.card}>
                            <div className={styles.stars}>
                                {[...Array(t.rating)].map((_, i) => (
                                    <Star key={i} size={16} fill="currentColor" className={styles.star} />
                                ))}
                            </div>
                            <p className={styles.quote}>"{t.quote}"</p>
                            <div className={styles.author}>
                                <div className={styles.avatar}>{t.name[0]}</div>
                                <div>
                                    <div className={styles.name}>{t.name}</div>
                                    <div className={styles.role}>{t.role}</div>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};
