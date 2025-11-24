'use client';

import React from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { MapPin, Calendar, Award } from 'lucide-react';
import Image from 'next/image';
import { Button } from '../ui/Button';
import styles from './UserProfileCard.module.css';

interface UserProfileCardProps {
    name: string;
    username: string;
    avatar: string;
    location: string;
    joinedDate: string;
    isVerified?: boolean;
    bio?: string;
    stats: {
        trips: number;
        followers: number;
        following: number;
    };
}

export const UserProfileCard = ({ name, username, avatar, location, joinedDate, isVerified, bio, stats }: UserProfileCardProps) => {
    return (
        <Card className={styles.card}>
            <div className={styles.header}>
                <div className={styles.avatarWrapper}>
                    <Image src={avatar} alt={name} fill className={styles.avatar} />
                </div>
                <h2 className={styles.name}>{name}</h2>
                <p className={styles.username}>@{username}</p>
                {isVerified && <Badge variant="success" className={styles.badge}>Identity Verified</Badge>}
            </div>

            <div className={styles.stats}>
                <div className={styles.statItem}>
                    <span className={styles.statValue}>{stats.trips}</span>
                    <span className={styles.statLabel}>Trips</span>
                </div>
                <div className={styles.statItem}>
                    <span className={styles.statValue}>{stats.followers}</span>
                    <span className={styles.statLabel}>Followers</span>
                </div>
                <div className={styles.statItem}>
                    <span className={styles.statValue}>{stats.following}</span>
                    <span className={styles.statLabel}>Following</span>
                </div>
            </div>

            {bio && <p className={styles.bio}>{bio}</p>}

            <div className={styles.info}>
                <div className={styles.infoItem}>
                    <MapPin size={16} className={styles.icon} />
                    <span>{location}</span>
                </div>
                <div className={styles.infoItem}>
                    <Calendar size={16} className={styles.icon} />
                    <span>Joined {joinedDate}</span>
                </div>
            </div>

            <div className={styles.actions}>
                <Button fullWidth>Follow</Button>
                <Button variant="outline" fullWidth>Message</Button>
            </div>
        </Card>
    );
};
