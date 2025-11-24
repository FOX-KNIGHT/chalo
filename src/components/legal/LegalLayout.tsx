'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Navbar } from '../layout/Navbar';
import { Footer } from '../layout/Footer';
import styles from './LegalLayout.module.css';
import clsx from 'clsx';

interface LegalLayoutProps {
    children: React.ReactNode;
    title: string;
    lastUpdated: string;
}

export const LegalLayout = ({ children, title, lastUpdated }: LegalLayoutProps) => {
    const pathname = usePathname();

    const links = [
        { href: '/legal/privacy-policy', label: 'Privacy Policy' },
        { href: '/legal/terms', label: 'Terms of Service' },
        { href: '/legal/accessibility', label: 'Accessibility' },
    ];

    return (
        <main>
            <Navbar />

            <div className={styles.header}>
                <div className="container">
                    <h1 className={styles.pageTitle}>{title}</h1>
                    <p className={styles.lastUpdated}>Last Updated: {lastUpdated}</p>
                </div>
            </div>

            <div className="container">
                <div className={styles.layout}>
                    <aside className={styles.sidebar}>
                        <nav className={styles.nav}>
                            {links.map(link => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={clsx(styles.navLink, pathname === link.href && styles.active)}
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </nav>
                    </aside>

                    <div className={styles.content}>
                        {children}
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
};
