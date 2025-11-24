import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { MapPin, Star, Calendar, Users, CheckCircle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import styles from './page.module.css';

// Mock data fetcher
const getDestination = (slug: string) => {
    // In a real app, this would fetch from an API
    return {
        name: "Manali",
        location: "Himachal Pradesh, India",
        description: "Nestled in the mountains of the Indian state of Himachal Pradesh near the northern end of the Kullu Valley, at an altitude of 2,050 m (6,726 ft) in the Beas River Valley. It is located in the Kullu district, about 270 km (168 mi) north of the state capital, Shimla.",
        price: 12999,
        rating: 4.8,
        reviews: 124,
        image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=2070&auto=format&fit=crop",
        highlights: ["Hadimba Temple", "Solang Valley", "Rohtang Pass", "Old Manali"],
        itinerary: [
            { day: 1, title: "Arrival & Acclimatization", desc: "Check-in to hotel, evening walk at Mall Road." },
            { day: 2, title: "Solang Valley Adventure", desc: "Paragliding, skiing, and ATV rides." },
            { day: 3, title: "Cultural Tour", desc: "Visit Hadimba Temple and Vashisht Hot Springs." }
        ]
    };
};

export default function DestinationDetail({ params }: { params: { slug: string } }) {
    const destination = getDestination(params.slug);

    return (
        <main>
            <Navbar />

            {/* Hero Section */}
            <div className={styles.hero}>
                <Image
                    src={destination.image}
                    alt={destination.name}
                    fill
                    className={styles.heroImage}
                    priority
                />
                <div className={styles.heroOverlay} />
                <div className="container">
                    <div className={styles.heroContent}>
                        <h1 className={styles.title}>{destination.name}</h1>
                        <div className={styles.location}>
                            <MapPin size={20} />
                            <span>{destination.location}</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container">
                <div className={styles.grid}>
                    {/* Main Content */}
                    <div className={styles.mainCol}>
                        <section className={styles.section}>
                            <h2 className={styles.sectionTitle}>Overview</h2>
                            <p className={styles.description}>{destination.description}</p>

                            <div className={styles.highlights}>
                                <h3 className={styles.subTitle}>Highlights</h3>
                                <div className={styles.tags}>
                                    {destination.highlights.map(tag => (
                                        <span key={tag} className={styles.tag}>{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </section>

                        <section className={styles.section}>
                            <h2 className={styles.sectionTitle}>Itinerary</h2>
                            <div className={styles.timeline}>
                                {destination.itinerary.map((item, index) => (
                                    <div key={index} className={styles.timelineItem}>
                                        <div className={styles.dayBadge}>Day {item.day}</div>
                                        <div className={styles.timelineContent}>
                                            <h4 className={styles.timelineTitle}>{item.title}</h4>
                                            <p className={styles.timelineDesc}>{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Sidebar */}
                    <div className={styles.sidebarCol}>
                        <Card className={styles.bookingCard}>
                            <div className={styles.priceHeader}>
                                <span className={styles.priceLabel}>Starting from</span>
                                <div className={styles.priceWrapper}>
                                    <span className={styles.currency}>₹</span>
                                    <span className={styles.price}>{destination.price.toLocaleString()}</span>
                                    <span className={styles.perPerson}>/person</span>
                                </div>
                            </div>

                            <div className={styles.ratingRow}>
                                <Star size={16} fill="currentColor" className={styles.star} />
                                <span className={styles.ratingVal}>{destination.rating}</span>
                                <span className={styles.reviewCount}>({destination.reviews} reviews)</span>
                            </div>

                            <div className={styles.features}>
                                <div className={styles.feature}>
                                    <CheckCircle size={16} className={styles.check} />
                                    <span>Verified Hotels</span>
                                </div>
                                <div className={styles.feature}>
                                    <CheckCircle size={16} className={styles.check} />
                                    <span>Breakfast Included</span>
                                </div>
                                <div className={styles.feature}>
                                    <CheckCircle size={16} className={styles.check} />
                                    <span>Local Guide</span>
                                </div>
                            </div>

                            <Link href="/booking" className={styles.bookLink}>
                                <Button size="lg" fullWidth>Book Now</Button>
                            </Link>

                            <p className={styles.guarantee}>Free cancellation up to 48 hours before trip.</p>
                        </Card>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}

// Generate static params for demo
export async function generateStaticParams() {
    return [
        { slug: 'manali' },
        { slug: 'goa' },
        { slug: 'rishikesh' },
        { slug: 'jaipur' },
        { slug: 'kerala' },
        { slug: 'ladakh' },
    ];
}
