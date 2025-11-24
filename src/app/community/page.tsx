'use client';

import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PageHeader } from '@/components/ui/PageHeader';
import { CommunityPost } from '@/components/community/CommunityPost';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { PenSquare, TrendingUp, Users } from 'lucide-react';
import styles from './page.module.css';

const posts = [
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
    },
    {
        id: '2',
        author: {
            name: "Rahul Verma",
            avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1887&auto=format&fit=crop",
            isVerified: true
        },
        content: "Looking for travel companions for a trip to Rajasthan in December. Planning to cover Jaipur, Jodhpur, and Jaisalmer. Budget is around ₹25k. Anyone interested? 🐪",
        tags: ["Rajasthan", "TravelBuddy", "DecemberTrip"],
        likes: 89,
        comments: 15,
        timestamp: "5 hours ago"
    },
    {
        id: '3',
        author: {
            name: "Ananya Gupta",
            avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop",
            isVerified: false
        },
        content: "Best cafes in Pondicherry? Visiting next week and need recommendations for good French food and coffee! ☕🥐",
        tags: ["Pondicherry", "Foodie", "Recommendations"],
        likes: 56,
        comments: 28,
        timestamp: "1 day ago"
    }
];

export default function CommunityPage() {
    return (
        <main>
            <Navbar />
            <PageHeader
                title="Community Hub"
                subtitle="Connect with fellow travelers, share stories, and find companions."
                backgroundImage="https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=2070&auto=format&fit=crop"
            />

            <div className="container">
                <div className={styles.layout}>
                    {/* Sidebar */}
                    <div className={styles.sidebar}>
                        <Card className={styles.menuCard}>
                            <Button fullWidth leftIcon={<PenSquare size={18} />} className={styles.createBtn}>
                                Create Post
                            </Button>

                            <div className={styles.menuSection}>
                                <h3 className={styles.menuTitle}>Feeds</h3>
                                <button className={`${styles.menuItem} ${styles.active}`}>
                                    <TrendingUp size={18} /> Trending
                                </button>
                                <button className={styles.menuItem}>
                                    <Users size={18} /> Travel Partners
                                </button>
                            </div>

                            <div className={styles.menuSection}>
                                <h3 className={styles.menuTitle}>Popular Tags</h3>
                                <div className={styles.tagCloud}>
                                    {["#SoloTravel", "#Goa", "#Trekking", "#Foodie", "#BudgetTravel"].map(tag => (
                                        <span key={tag} className={styles.tag}>{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </Card>
                    </div>

                    {/* Feed */}
                    <div className={styles.feed}>
                        {posts.map(post => (
                            <CommunityPost key={post.id} {...post} />
                        ))}
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
