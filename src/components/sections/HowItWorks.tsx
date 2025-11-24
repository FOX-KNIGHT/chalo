import React from 'react';
import { UserPlus, Map, Plane } from 'lucide-react';
import styles from './HowItWorks.module.css';

const steps = [
    {
        icon: <UserPlus size={32} />,
        title: "Connect",
        description: "Create your profile, verify your identity, and match with travelers who share your interests."
    },
    {
        icon: <Map size={32} />,
        title: "Plan",
        description: "Collaborate on itineraries, book hotels, and plan activities together using our trip tools."
    },
    {
        icon: <Plane size={32} />,
        title: "Travel",
        description: "Embark on your adventure with confidence, knowing you have a trusted companion by your side."
    }
];

export const HowItWorks = () => {
    return (
        <section className={styles.section}>
            <div className="container">
                <div className={styles.header}>
                    <h2 className={styles.title}>How Chal Saathi Works</h2>
                    <p className={styles.subtitle}>Your journey to finding the perfect travel companion starts here.</p>
                </div>

                <div className={styles.grid}>
                    {steps.map((step, index) => (
                        <div key={index} className={styles.step}>
                            <div className={styles.iconWrapper}>
                                {step.icon}
                            </div>
                            <h3 className={styles.stepTitle}>{step.title}</h3>
                            <p className={styles.stepDescription}>{step.description}</p>
                            {index < steps.length - 1 && <div className={styles.connector} />}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
