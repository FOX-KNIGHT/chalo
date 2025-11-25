'use client';

import React, { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import { MapPin, Star, Users, Calendar as CalendarIcon, ArrowLeft, Share2 } from 'lucide-react';
import { getDestinationBySlug } from '@/data/destinations';
import { Calendar } from '@/components/ui/Calendar';
import { ItineraryBuilder } from '@/components/trip/ItineraryBuilder';
import { Chatbot } from '@/components/features/Chatbot';
import { Button } from '@/components/ui/Button';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import styles from './TripPlanner.module.css';

export default function TripPlannerPage() {
    const params = useParams();
    const router = useRouter();
    const destination = getDestinationBySlug(params.destination as string);

    const [startDate, setStartDate] = useState<Date | undefined>();
    const [endDate, setEndDate] = useState<Date | undefined>();
    const [numberOfDays, setNumberOfDays] = useState(3);

    if (!destination) {
        return (
            <div className={styles.notFound}>
                <h1>Destination not found</h1>
                <Button onClick={() => router.push('/')}>Go Home</Button>
            </div>
        );
    }

    const handleDateRangeSelect = (start: Date, end: Date) => {
        setStartDate(start);
        setEndDate(end);
        const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
        setNumberOfDays(days);
    };

    return (
        <>
            <Navbar />
            <main className={styles.main}>
                {/* Hero Section */}
                <section className={styles.hero}>
                    <div className={styles.heroImage}>
                        <Image
                            src={destination.image}
                            alt={destination.name}
                            fill
                            className={styles.image}
                            priority
                        />
                        <div className={styles.heroOverlay} />
                    </div>
                    <div className={styles.heroContent}>
                        <div className="container">
                            <button className={styles.backButton} onClick={() => router.back()}>
                                <ArrowLeft size={20} />
                                Back
                            </button>
                            <h1 className={styles.heroTitle}>{destination.name}</h1>
                            <div className={styles.heroMeta}>
                                <span className={styles.metaItem}>
                                    <MapPin size={18} />
                                    {destination.location}, {destination.country}
                                </span>
                                <span className={styles.metaItem}>
                                    <Star size={18} fill="currentColor" />
                                    {destination.rating} ({destination.reviews} reviews)
                                </span>
                                <span className={styles.metaItem}>
                                    <Users size={18} />
                                    {destination.travelers} travelers looking
                                </span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Main Content */}
                <section className={styles.content}>
                    <div className="container">
                        <div className={styles.grid}>
                            {/* Left Column - Info & Calendar */}
                            <div className={styles.leftColumn}>
                                {/* Destination Info */}
                                <div className={styles.infoCard}>
                                    <h2 className={styles.sectionTitle}>About {destination.name}</h2>
                                    <p className={styles.description}>{destination.description}</p>

                                    <div className={styles.tags}>
                                        {destination.tags.map(tag => (
                                            <span key={tag} className={styles.tag}>{tag}</span>
                                        ))}
                                    </div>

                                    <div className={styles.infoGrid}>
                                        <div className={styles.infoItem}>
                                            <span className={styles.infoLabel}>Best Time to Visit</span>
                                            <span className={styles.infoValue}>{destination.bestTimeToVisit}</span>
                                        </div>
                                        <div className={styles.infoItem}>
                                            <span className={styles.infoLabel}>Estimated Cost</span>
                                            <span className={styles.infoValue}>₹{destination.price.toLocaleString()}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Calendar */}
                                <div className={styles.calendarCard}>
                                    <h2 className={styles.sectionTitle}>
                                        <CalendarIcon size={24} />
                                        Select Your Dates
                                    </h2>
                                    <Calendar
                                        mode="range"
                                        selectedStartDate={startDate}
                                        selectedEndDate={endDate}
                                        onRangeSelect={handleDateRangeSelect}
                                    />
                                    {startDate && endDate && (
                                        <div className={styles.datesSummary}>
                                            <p className={styles.datesText}>
                                                <strong>{numberOfDays} days</strong> trip from{' '}
                                                {startDate.toLocaleDateString()} to {endDate.toLocaleDateString()}
                                            </p>
                                        </div>
                                    )}
                                </div>

                                {/* Share & Actions */}
                                <div className={styles.actions}>
                                    <Button fullWidth variant="outline" leftIcon={<Share2 size={18} />}>
                                        Share Trip Plan
                                    </Button>
                                    <Button fullWidth>Find Travel Companions</Button>
                                </div>
                            </div>

                            {/* Right Column - Itinerary Builder */}
                            <div className={styles.rightColumn}>
                                <ItineraryBuilder
                                    activities={destination.activities}
                                    numberOfDays={numberOfDays}
                                />
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
            <Chatbot />
        </>
    );
}
