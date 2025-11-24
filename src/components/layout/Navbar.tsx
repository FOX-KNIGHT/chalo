'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X, User } from 'lucide-react';
import { Button } from '../ui/Button';
import styles from './Navbar.module.css';
import clsx from 'clsx';

export const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    return (
        <nav className={styles.navbar}>
            <div className={clsx("container", styles.container)}>
                <Link href="/" className={styles.logo}>
                    Chal Saathi
                </Link>

                {/* Desktop Nav */}
                <div className={styles.desktopNav}>
                    <Link href="/destinations" className={styles.navLink}>Destinations</Link>
                    <Link href="/trip-planner" className={styles.navLink}>Trip Planner</Link>
                    <Link href="/community" className={styles.navLink}>Community</Link>
                    <Link href="/about" className={styles.navLink}>About</Link>
                </div>

                <div className={styles.desktopAuth}>
                    <Button variant="ghost" size="sm">Log In</Button>
                    <Button variant="primary" size="sm">Sign Up</Button>
                </div>

                {/* Mobile Menu Button */}
                <button className={styles.menuButton} onClick={toggleMenu} aria-label="Toggle menu">
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Nav */}
            {isMenuOpen && (
                <div className={styles.mobileNav}>
                    <Link href="/destinations" className={styles.mobileNavLink} onClick={toggleMenu}>Destinations</Link>
                    <Link href="/trip-planner" className={styles.mobileNavLink} onClick={toggleMenu}>Trip Planner</Link>
                    <Link href="/community" className={styles.mobileNavLink} onClick={toggleMenu}>Community</Link>
                    <Link href="/about" className={styles.mobileNavLink} onClick={toggleMenu}>About</Link>
                    <div className={styles.mobileAuth}>
                        <Button variant="ghost" fullWidth onClick={toggleMenu}>Log In</Button>
                        <Button variant="primary" fullWidth onClick={toggleMenu}>Sign Up</Button>
                    </div>
                </div>
            )}
        </nav>
    );
};
