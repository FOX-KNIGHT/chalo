'use client';

import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PageHeader } from '@/components/ui/PageHeader';
import { BlogCard } from '@/components/blog/BlogCard';
import styles from './page.module.css';

const posts = [
    {
        id: '1',
        title: "10 Hidden Gems in Himachal Pradesh You Must Visit",
        excerpt: "Discover the untouched beauty of Himachal beyond the usual tourist spots. From Chitkul to Jibhi, here are the best offbeat destinations.",
        image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=2070&auto=format&fit=crop",
        category: "Destinations",
        date: "Nov 15, 2024",
        readTime: "5 min read",
        slug: "hidden-gems-himachal"
    },
    {
        id: '2',
        title: "The Ultimate Guide to Solo Female Travel in India",
        excerpt: "Safety tips, best destinations, and community advice for women traveling solo in India. Empower your journey with confidence.",
        image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?q=80&w=2070&auto=format&fit=crop",
        category: "Guides",
        date: "Nov 10, 2024",
        readTime: "8 min read",
        slug: "solo-female-travel-guide"
    },
    {
        id: '3',
        title: "Budget Travel: How to Explore Kerala Under ₹15k",
        excerpt: "Experience God's Own Country without breaking the bank. Itinerary, stay options, and food hacks for budget travelers.",
        image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=2070&auto=format&fit=crop",
        category: "Budget Tips",
        date: "Nov 05, 2024",
        readTime: "6 min read",
        slug: "budget-kerala-trip"
    },
    {
        id: '4',
        title: "Why You Should Travel with a Stranger",
        excerpt: "The psychology of travel companionship and how meeting new people on the road can change your perspective on life.",
        image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=2070&auto=format&fit=crop",
        category: "Community",
        date: "Oct 28, 2024",
        readTime: "4 min read",
        slug: "travel-with-strangers"
    }
];

const categories = ["All", "Destinations", "Guides", "Budget Tips", "Community", "Food"];

export default function BlogPage() {
    const [selectedCategory, setSelectedCategory] = useState("All");

    const filteredPosts = selectedCategory === "All"
        ? posts
        : posts.filter(post => post.category === selectedCategory);

    return (
        <main>
            <Navbar />
            <PageHeader
                title="Travel Stories & Tips"
                subtitle="Inspiration, guides, and stories from the Chal Saathi community."
                backgroundImage="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop"
            />

            <div className="container">
                <div className={styles.content}>
                    {/* Categories */}
                    <div className={styles.categories}>
                        {categories.map(cat => (
                            <button
                                key={cat}
                                className={`${styles.catBtn} ${selectedCategory === cat ? styles.activeCat : ''}`}
                                onClick={() => setSelectedCategory(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    {/* Grid */}
                    <div className={styles.grid}>
                        {filteredPosts.map(post => (
                            <BlogCard key={post.id} {...post} />
                        ))}
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
