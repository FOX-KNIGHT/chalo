'use client';

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PageHeader } from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';
import { Mail, Phone, MapPin } from 'lucide-react';
import styles from './page.module.css';

export default function ContactPage() {
    return (
        <main>
            <Navbar />
            <PageHeader
                title="Contact Us"
                subtitle="We'd love to hear from you. Get in touch with us."
                backgroundImage="https://images.unsplash.com/photo-1423666639041-f142fcb9631f?q=80&w=2070&auto=format&fit=crop"
            />

            <div className="container">
                <div className={styles.grid}>
                    <div className={styles.infoCol}>
                        <h2 className={styles.heading}>Get in Touch</h2>
                        <p className={styles.text}>
                            Have a question about a trip? Need help with verification? Or just want to say hi? Our team is here to help.
                        </p>

                        <div className={styles.contactInfo}>
                            <div className={styles.item}>
                                <Mail className={styles.icon} size={24} />
                                <div>
                                    <h3 className={styles.label}>Email</h3>
                                    <p>support@chalsaathi.com</p>
                                </div>
                            </div>
                            <div className={styles.item}>
                                <Phone className={styles.icon} size={24} />
                                <div>
                                    <h3 className={styles.label}>Phone</h3>
                                    <p>+91 98765 43210</p>
                                </div>
                            </div>
                            <div className={styles.item}>
                                <MapPin className={styles.icon} size={24} />
                                <div>
                                    <h3 className={styles.label}>Office</h3>
                                    <p>Indiranagar, Bengaluru, Karnataka, India</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className={styles.formCol}>
                        <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
                            <div className={styles.formGroup}>
                                <label htmlFor="name" className={styles.label}>Name</label>
                                <input type="text" id="name" className={styles.input} placeholder="Your Name" required />
                            </div>
                            <div className={styles.formGroup}>
                                <label htmlFor="email" className={styles.label}>Email</label>
                                <input type="email" id="email" className={styles.input} placeholder="your@email.com" required />
                            </div>
                            <div className={styles.formGroup}>
                                <label htmlFor="message" className={styles.label}>Message</label>
                                <textarea id="message" className={styles.textarea} rows={5} placeholder="How can we help?" required />
                            </div>
                            <Button size="lg" fullWidth>Send Message</Button>
                        </form>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
