'use client';

import React from 'react';
import { Share2, Calendar, MapPin, Users } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import Image from 'next/image';
import styles from './TripCard.module.css';

interface TripCardProps {
    title: string;
    destination: string;
    dates: string;
    image: string;
    hostName: string;
    hostAvatar?: string;
}

export const TripCard = ({ title, destination, dates, image, hostName, hostAvatar }: TripCardProps) => {
    const handleShare = () => {
        // Simulation of share functionality
        if (navigator.share) {
            navigator.share({
                title: `Join my trip to ${destination}!`,
                text: `I'm planning a trip to ${destination} on Chal Saathi. Come join me!`,
                url: window.location.href,
            }).catch(console.error);
        } else {
            alert("Link copied to clipboard!");
        }
    };

    return (
        <Card className={styles.card}>
            <div className={styles.imageWrapper}>
                <Image
                    src={image}
                    alt={destination}
                    fill
                    className={styles.image}
                    sizes="(max-width: 768px) 100vw, 400px"
                />
                <div className={styles.overlay}>
                    <div className={styles.host}>
                        <div className={styles.avatar}>
                            {hostAvatar ? <img src={hostAvatar} alt={hostName} /> : hostName[0]}
                        </div>
                        <span className={styles.hostName}>Hosted by {hostName}</span>
                    </div>
                </div>
            </div>

            <div className={styles.content}>
                <h3 className={styles.title}>{title}</h3>

                <div className={styles.meta}>
                    <div className={styles.metaItem}>
                        <MapPin size={16} className={styles.icon} />
                        <span>{destination}</span>
                    </div>
                    <div className={styles.metaItem}>
                        <Calendar size={16} className={styles.icon} />
                        <span>{dates}</span>
                    </div>
                    <div className={styles.metaItem}>
                        <Users size={16} className={styles.icon} />
                        <span>Looking for 2-3 companions</span>
                    </div>
                </div>

                <div className={styles.actions}>
                    <Button fullWidth>View Details</Button>
                    <Button variant="secondary" onClick={handleShare} aria-label="Share trip">
                        <Share2 size={20} />
                    </Button>
                </div>
            </div>
        </Card>
    );
};
