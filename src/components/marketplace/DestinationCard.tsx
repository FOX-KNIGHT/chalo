'use client';

import React from 'react';
import Image from 'next/image';
import { MapPin, Star, ArrowRight } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import Link from 'next/link';
import styles from './DestinationCard.module.css';

interface DestinationCardProps {
    id: string;
    name: string;
    location: string;
    image: string;
    price: number;
    rating: number;
    reviews: number;
    slug: string;
}

export const DestinationCard = ({ name, location, image, price, rating, reviews, slug }: DestinationCardProps) => {
    return (
        <Card className={styles.card} hoverable>
            <div className={styles.imageWrapper}>
                <Image
                    src={image}
                    alt={name}
                    fill
                    className={styles.image}
                    sizes="(max-width: 768px) 100vw, 400px"
                />
                <div className={styles.priceTag}>
                    <span className={styles.priceLabel}>From</span>
                    <span className={styles.priceValue}>₹{price.toLocaleString()}</span>
                </div>
            </div>

            <div className={styles.content}>
                <div className={styles.header}>
                    <h3 className={styles.name}>{name}</h3>
                    <div className={styles.rating}>
                        <Star size={16} fill="currentColor" className={styles.starIcon} />
                        <span className={styles.ratingValue}>{rating}</span>
                        <span className={styles.reviewCount}>({reviews})</span>
                    </div>
                </div>

                <div className={styles.location}>
                    <MapPin size={16} className={styles.pinIcon} />
                    <span>{location}</span>
                </div>

                <div className={styles.footer}>
                    <Link href={`/destinations/${slug}`} className={styles.link}>
                        <Button fullWidth rightIcon={<ArrowRight size={16} />}>
                            Explore
                        </Button>
                    </Link>
                </div>
            </div>
        </Card>
    );
};
