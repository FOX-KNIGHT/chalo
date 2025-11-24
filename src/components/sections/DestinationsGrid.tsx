import React from 'react';
import Image from 'next/image';
import { MapPin, Users } from 'lucide-react';
import { Card } from '../ui/Card';
import styles from './DestinationsGrid.module.css';

const destinations = [
    {
        name: "Manali",
        image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=2070&auto=format&fit=crop",
        travelers: 124,
        tags: ["Mountains", "Adventure"]
    },
    {
        name: "Goa",
        image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1974&auto=format&fit=crop",
        travelers: 89,
        tags: ["Beaches", "Party"]
    },
    {
        name: "Rishikesh",
        image: "https://images.unsplash.com/photo-1590664216212-62e763768cae?q=80&w=2070&auto=format&fit=crop",
        travelers: 56,
        tags: ["Spirituality", "Rafting"]
    },
    {
        name: "Jaipur",
        image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=2070&auto=format&fit=crop",
        travelers: 42,
        tags: ["Culture", "History"]
    }
];

export const DestinationsGrid = () => {
    return (
        <section className={styles.section}>
            <div className="container">
                <div className={styles.header}>
                    <h2 className={styles.title}>Trending Destinations</h2>
                    <p className={styles.subtitle}>Find companions for these popular spots right now.</p>
                </div>

                <div className={styles.grid}>
                    {destinations.map((dest, index) => (
                        <Card key={index} className={styles.card} hoverable>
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
                                    <span>India</span>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};
