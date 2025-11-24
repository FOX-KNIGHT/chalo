'use client';

import React from 'react';
import { Search, MapPin, Calendar } from 'lucide-react';
import { Button } from '../ui/Button';
import styles from './Hero.module.css';

export const Hero = () => {
    return (
        <section className={styles.hero}>
            <div className={styles.overlay} />
            <div className={styles.content}>
                <h1 className={styles.headline}>
                    Never miss an adventure for the <span className={styles.highlight}>lack of a companion.</span>
                </h1>
                <p className={styles.subheadline}>
                    Connect with verified travelers, plan your dream trip, and explore the world with someone who shares your vibe.
                </p>

                <div className={styles.searchContainer}>
                    <div className={styles.searchBar}>
                        <div className={styles.inputGroup}>
                            <MapPin className={styles.icon} size={20} />
                            <input type="text" placeholder="Where to?" className={styles.input} />
                        </div>
                        <div className={styles.divider} />
                        <div className={styles.inputGroup}>
                            <Calendar className={styles.icon} size={20} />
                            <input type="text" placeholder="When?" className={styles.input} />
                        </div>
                        <Button size="lg" className={styles.searchButton}>
                            <Search size={20} />
                            <span className={styles.searchButtonText}>Find Companion</span>
                        </Button>
                    </div>
                </div>

                <div className={styles.tags}>
                    <span>Popular:</span>
                    <button className={styles.tag}>Manali</button>
                    <button className={styles.tag}>Goa</button>
                    <button className={styles.tag}>Rishikesh</button>
                    <button className={styles.tag}>Kerala</button>
                </div>
            </div>
        </section>
    );
};
