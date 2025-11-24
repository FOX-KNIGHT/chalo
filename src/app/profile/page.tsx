'use client';

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { UserProfileCard } from '@/components/profile/UserProfileCard';
import { Card } from '@/components/ui/Card';
import { TripCard } from '@/components/tools/TripCard';
import { Settings, Shield, Bell } from 'lucide-react';
import styles from './page.module.css';

const myTrips = [
    {
        id: '1',
        title: "Weekend in Coorg",
        destination: "Coorg, Karnataka",
        dates: "Nov 25 - Nov 27",
        image: "https://images.unsplash.com/photo-1596021688656-35fdc9ed0274?q=80&w=1974&auto=format&fit=crop",
        hostName: "You",
    },
    {
        id: '2',
        title: "Goa Beach Party",
        destination: "North Goa",
        dates: "Dec 20 - Dec 25",
        image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1974&auto=format&fit=crop",
        hostName: "You",
    }
];

export default function ProfilePage() {
    return (
        <main>
            <Navbar />

            <div className={styles.header}>
                <div className="container">
                    <h1 className={styles.pageTitle}>My Dashboard</h1>
                </div>
            </div>

            <div className="container">
                <div className={styles.layout}>
                    {/* Sidebar */}
                    <div className={styles.sidebar}>
                        <UserProfileCard
                            name="Ayush Barik"
                            username="ayushbarik"
                            avatar="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1887&auto=format&fit=crop"
                            location="Bengaluru, India"
                            joinedDate="Sep 2023"
                            isVerified={true}
                            bio="Travel enthusiast | Photographer | Looking for adventure buddies 📸🏔️"
                            stats={{ trips: 12, followers: 345, following: 120 }}
                        />

                        <div className={styles.menu}>
                            <button className={styles.menuItem}>
                                <Settings size={20} /> Settings
                            </button>
                            <button className={styles.menuItem}>
                                <Shield size={20} /> Privacy & Security
                            </button>
                            <button className={styles.menuItem}>
                                <Bell size={20} /> Notifications
                            </button>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className={styles.content}>
                        <section className={styles.section}>
                            <div className={styles.sectionHeader}>
                                <h2 className={styles.sectionTitle}>Upcoming Trips</h2>
                                <button className={styles.linkBtn}>View All</button>
                            </div>
                            <div className={styles.tripGrid}>
                                {myTrips.map(trip => (
                                    <TripCard key={trip.id} {...trip} />
                                ))}
                            </div>
                        </section>

                        <section className={styles.section}>
                            <h2 className={styles.sectionTitle}>Account Status</h2>
                            <Card className={styles.statusCard}>
                                <div className={styles.statusItem}>
                                    <div className={styles.statusIconSuccess}>
                                        <Shield size={24} />
                                    </div>
                                    <div>
                                        <h3 className={styles.statusTitle}>Identity Verified</h3>
                                        <p className={styles.statusDesc}>Your Aadhar verification is complete.</p>
                                    </div>
                                </div>
                            </Card>
                        </section>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
