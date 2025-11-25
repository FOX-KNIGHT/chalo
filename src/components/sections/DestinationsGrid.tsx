'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Users, ArrowRight } from 'lucide-react';
import { destinations } from '@/data/destinations';
import { Card } from '../ui/Card';
import styles from './DestinationsGrid.module.css';

export const DestinationsGrid = () => {
    return (
        <section className={styles.section}>
            <div className="container">
                <div className={styles.header}>
                    <h2 className={styles.title}>Trending Destinations</h2>
                    <p className={styles.subtitle}>Find companions for these popular spots right now.</p>
                </div>

                <div className={styles.grid}>
                    {destinations.map((dest) => (
                        <Link
                            key={dest.id}
                            href={`/trip-planner/${dest.slug}`}
                            className={styles.cardLink}
                        >
                            <Card className={styles.card} hoverable>
                                <div className={styles.imageWrapper}>
                                    <Image
                                        src={dest.image}
                                        alt={dest.name}
                                        fill
                                        className={styles.image}
                                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                    />
                                    <div className={styles.tagOverlay}>
                                        {dest.tags.map(tag => <span key={tag} className={styles.tag}>{tag}</span>)}
                                    </div>
                                </div>
                                <div className={styles.content}>
                                    <div className={styles.meta}>
                                        <h3 className={styles.name}>{dest.name}</h3>
                                        <div className={styles.travelers}>
                                            <Users size={16} />
                                            <span>{dest.travelers} looking</span>
                                        </div>
                                    </div>
                                    <div className={styles.location}>
                                        <MapPin size={16} className={styles.pinIcon} />
                                        <span>{dest.location}, {dest.country}</span>
                                    </div>
                                    <div className={styles.planButton}>
                                        <span>Plan Trip</span>
                                        <ArrowRight size={16} />
                                    </div>
                                </div>
                            </Card>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
};
