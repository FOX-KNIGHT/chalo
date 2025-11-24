import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { UserProfileCard } from '@/components/profile/UserProfileCard';
import { TripCard } from '@/components/tools/TripCard';
import { CommunityPost } from '@/components/community/CommunityPost';
import styles from './page.module.css';

// Mock fetcher
const getUser = (username: string) => {
    return {
        name: "Priya Sharma",
        username: "priyatravels",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=crop",
        location: "Mumbai, India",
        joinedDate: "Jan 2024",
        isVerified: true,
        bio: "Solo traveler exploring the hidden gems of India. Coffee addict. ☕",
        stats: { trips: 8, followers: 1250, following: 450 },
        trips: [
            {
                id: '101',
                title: "Spiti Valley Expedition",
                destination: "Spiti, HP",
                dates: "Completed",
                image: "https://images.unsplash.com/photo-1566808908656-76c3f6731481?q=80&w=2070&auto=format&fit=crop",
                hostName: "Priya Sharma",
                hostAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=crop"
            }
        ],
        posts: [
            {
                id: '1',
                author: {
                    name: "Priya Sharma",
                    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1887&auto=format&fit=crop",
                    isVerified: true
                },
                content: "Just returned from an amazing solo trip to Spiti Valley! The landscapes are surreal. Highly recommend staying at the monastery guesthouses for an authentic experience. 🏔️ #Spiti #SoloTravel #Himalayas",
                image: "https://images.unsplash.com/photo-1566808908656-76c3f6731481?q=80&w=2070&auto=format&fit=crop",
                tags: ["Spiti", "SoloTravel", "Himalayas"],
                likes: 245,
                comments: 42,
                timestamp: "2 hours ago"
            }
        ]
    };
};

export default function PublicProfilePage({ params }: { params: { username: string } }) {
    const user = getUser(params.username);

    return (
        <main>
            <Navbar />

            <div className="container">
                <div className={styles.layout}>
                    <div className={styles.sidebar}>
                        <UserProfileCard {...user} />
                    </div>

                    <div className={styles.content}>
                        <section className={styles.section}>
                            <h2 className={styles.sectionTitle}>Recent Trips</h2>
                            <div className={styles.tripGrid}>
                                {user.trips.map(trip => (
                                    <TripCard key={trip.id} {...trip} />
                                ))}
                            </div>
                        </section>

                        <section className={styles.section}>
                            <h2 className={styles.sectionTitle}>Activity</h2>
                            <div className={styles.feed}>
                                {user.posts.map(post => (
                                    <CommunityPost key={post.id} {...post} />
                                ))}
                            </div>
                        </section>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}

export async function generateStaticParams() {
    return [
        { username: 'priyatravels' },
        { username: 'rahulverma' }
    ];
}
