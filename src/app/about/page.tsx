import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PageHeader } from '@/components/ui/PageHeader';
import { Card } from '@/components/ui/Card';
import Image from 'next/image';
import styles from './page.module.css';

export default function AboutPage() {
    return (
        <main>
            <Navbar />
            <PageHeader
                title="About Chal Saathi"
                subtitle="Building the future of travel, together."
                backgroundImage="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?q=80&w=2074&auto=format&fit=crop"
            />

            <div className="container">
                {/* The Problem */}
                <section className={styles.section}>
                    <div className={styles.grid}>
                        <div className={styles.textCol}>
                            <h2 className={styles.heading}>The Problem</h2>
                            <p className={styles.text}>
                                Travel should be about freedom and discovery, but for many—especially students and solo female travelers—it's often accompanied by anxiety.
                            </p>
                            <p className={styles.text}>
                                "Will I be safe?" "Is it too expensive?" "Who will take my photos?"
                            </p>
                            <p className={styles.text}>
                                These questions stop millions of potential adventures before they even begin. We realized that the biggest barrier to travel isn't money or time—it's companionship.
                            </p>
                        </div>
                        <div className={styles.imageCol}>
                            <div className={styles.imageWrapper}>
                                <Image
                                    src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop"
                                    alt="Solo traveler looking at map"
                                    fill
                                    className={styles.image}
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* The Solution */}
                <section className={styles.section}>
                    <div className={styles.gridReverse}>
                        <div className={styles.textCol}>
                            <h2 className={styles.heading}>The Solution</h2>
                            <p className={styles.text}>
                                Chal Saathi is more than just a travel app; it's a movement. We connect you with verified, like-minded travelers who share your itinerary and vibe.
                            </p>
                            <p className={styles.text}>
                                With Aadhar-verified profiles, smart matching algorithms, and community-driven safety features, we're making travel accessible, safe, and social for everyone.
                            </p>
                        </div>
                        <div className={styles.imageCol}>
                            <div className={styles.imageWrapper}>
                                <Image
                                    src="https://images.unsplash.com/photo-1539635278303-d4002c07eae3?q=80&w=2070&auto=format&fit=crop"
                                    alt="Group of friends traveling"
                                    fill
                                    className={styles.image}
                                />
                            </div>
                        </div>
                    </div>
                </section>

                {/* Founder Vision */}
                <section className={styles.visionSection}>
                    <Card className={styles.visionCard}>
                        <h2 className={styles.heading}>Founder's Vision</h2>
                        <blockquote className={styles.quote}>
                            "We built Chal Saathi because we believe no one should have to cancel a trip just because they couldn't find a companion. We want to empower every student and young professional in India to explore this beautiful country without fear."
                        </blockquote>
                        <div className={styles.founders}>
                            <div className={styles.founder}>
                                <div className={styles.founderAvatar}>A</div>
                                <div className={styles.founderInfo}>
                                    <strong>Ayush Animesh Barik</strong>
                                    <span>Co-Founder</span>
                                </div>
                            </div>
                            <div className={styles.founder}>
                                <div className={styles.founderAvatar}>D</div>
                                <div className={styles.founderInfo}>
                                    <strong>Depesh Singh</strong>
                                    <span>Co-Founder</span>
                                </div>
                            </div>
                        </div>
                    </Card>
                </section>
            </div>

            <Footer />
        </main>
    );
}
