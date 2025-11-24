import React from 'react';
import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin, Mail } from 'lucide-react';
import styles from './Footer.module.css';

export const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.grid}>
                    {/* Brand Column */}
                    <div className={styles.brandCol}>
                        <Link href="/" className={styles.logo}>Chal Saathi</Link>
                        <p className={styles.tagline}>Never miss an adventure for the lack of a companion.</p>
                        <div className={styles.socials}>
                            <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
                            <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
                            <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
                            <a href="#" aria-label="LinkedIn"><Linkedin size={20} /></a>
                        </div>
                    </div>

                    {/* Links Columns */}
                    <div className={styles.linksCol}>
                        <h4>Company</h4>
                        <Link href="/about">About Us</Link>
                        <Link href="/careers">Careers</Link>
                        <Link href="/press">Press</Link>
                        <Link href="/contact">Contact</Link>
                    </div>

                    <div className={styles.linksCol}>
                        <h4>Explore</h4>
                        <Link href="/destinations">Destinations</Link>
                        <Link href="/trip-planner">Trip Planner</Link>
                        <Link href="/community">Community</Link>
                        <Link href="/blog">Blog</Link>
                    </div>

                    <div className={styles.linksCol}>
                        <h4>Legal</h4>
                        <Link href="/privacy">Privacy Policy</Link>
                        <Link href="/terms">Terms of Service</Link>
                        <Link href="/cookies">Cookie Policy</Link>
                        <Link href="/accessibility">Accessibility</Link>
                    </div>
                </div>

                <div className={styles.bottom}>
                    <p>&copy; {new Date().getFullYear()} Chal Saathi. All rights reserved.</p>
                    <p>Made with ❤️ in India.</p>
                </div>
            </div>
        </footer>
    );
};
