'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { MapPinOff, Home, Search } from 'lucide-react';
import styles from './not-found.module.css';

export default function NotFound() {
    return (
        <main className={styles.main}>
            <Navbar />

            <div className="container">
                <div className={styles.content}>
                    <div className={styles.iconWrapper}>
                        <MapPinOff size={64} className={styles.icon} />
                    </div>

                    <h1 className={styles.title}>404 - Destination Not Found</h1>
                    <p className={styles.description}>
                        Looks like you've wandered off the map. The page you're looking for doesn't exist or has been moved.
                    </p>

                    <div className={styles.actions}>
                        <Link href="/">
                            <Button leftIcon={<Home size={18} />}>Go Home</Button>
                        </Link>
                        <Link href="/destinations">
                            <Button variant="outline" leftIcon={<Search size={18} />}>Explore Destinations</Button>
                        </Link>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
