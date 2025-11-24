import React from 'react';
import { ShieldCheck, Users, Heart, Zap } from 'lucide-react';
import { Card } from '../ui/Card';
import styles from './Features.module.css';

const features = [
    {
        icon: <ShieldCheck size={24} />,
        title: "Verified Profiles",
        description: "Every user is verified with Aadhar/Government ID to ensure your safety."
    },
    {
        icon: <Users size={24} />,
        title: "Smart Matching",
        description: "Our algorithm connects you with travelers who share your budget and interests."
    },
    {
        icon: <Heart size={24} />,
        title: "Community Driven",
        description: "Join a vibrant community of travelers sharing stories, tips, and advice."
    },
    {
        icon: <Zap size={24} />,
        title: "Instant Planning",
        description: "Use our trip planner tools to create itineraries in minutes, not hours."
    }
];

export const Features = () => {
    return (
        <section className={styles.section}>
            <div className="container">
                <div className={styles.header}>
                    <h2 className={styles.title}>Why Choose Chal Saathi?</h2>
                    <p className={styles.subtitle}>We're building the safest and most connected travel community in India.</p>
                </div>

                <div className={styles.grid}>
                    {features.map((feature, index) => (
                        <Card key={index} className={styles.card} hoverable>
                            <div className={styles.iconWrapper}>
                                {feature.icon}
                            </div>
                            <h3 className={styles.featureTitle}>{feature.title}</h3>
                            <p className={styles.featureDescription}>{feature.description}</p>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};
