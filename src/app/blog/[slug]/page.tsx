import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ShareButtons } from '@/components/blog/ShareButtons';
import { Badge } from '@/components/ui/Badge';
import { Calendar, Clock, User } from 'lucide-react';
import Image from 'next/image';
import styles from './page.module.css';
import { Metadata } from 'next';

// Mock fetcher
const getPost = (slug: string) => {
    return {
        title: "10 Hidden Gems in Himachal Pradesh You Must Visit",
        excerpt: "Discover the untouched beauty of Himachal beyond the usual tourist spots. From Chitkul to Jibhi, here are the best offbeat destinations.",
        content: `
      <p>Himachal Pradesh is more than just Shimla and Manali. While these popular destinations have their charm, the real magic of the mountains lies in the unexplored villages and valleys.</p>
      
      <h2>1. Chitkul - The Last Village of India</h2>
      <p>Located in the Kinnaur district, Chitkul is the last inhabited village near the Indo-China border. The air is crisp, the potatoes are famous, and the views of the Baspa river are breathtaking.</p>
      
      <h2>2. Jibhi - The Hamptons of Himachal</h2>
      <p>Tucked away in the Banjar Valley, Jibhi is known for its Victorian-style wooden cottages and the serene Jibhi Waterfall. It's a perfect spot for writers and artists looking for inspiration.</p>
      
      <h2>3. Barot Valley</h2>
      <p>Famous for trout fishing and the Nargu Wildlife Sanctuary, Barot is a paradise for nature lovers. The Uhl river adds to the scenic beauty of this quiet valley.</p>
      
      <p>Traveling to these places requires a bit more planning, but the solitude and beauty you'll find are well worth the effort. Make sure to respect the local culture and practice sustainable tourism.</p>
    `,
        image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=2070&auto=format&fit=crop",
        category: "Destinations",
        date: "Nov 15, 2024",
        readTime: "5 min read",
        author: "Ayush Barik",
        slug: "hidden-gems-himachal"
    };
};

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
    const post = getPost(params.slug);
    return {
        title: `${post.title} | Chal Saathi Blog`,
        description: post.excerpt,
        openGraph: {
            title: post.title,
            description: post.excerpt,
            images: [post.image],
            type: 'article',
        },
    };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
    const post = getPost(params.slug);

    // JSON-LD Structured Data
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        image: post.image,
        author: {
            '@type': 'Person',
            name: post.author,
        },
        datePublished: '2024-11-15', // ISO date in real app
        description: post.excerpt,
    };

    return (
        <main>
            <Navbar />

            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            <article className={styles.article}>
                <div className={styles.hero}>
                    <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        className={styles.heroImage}
                        priority
                    />
                    <div className={styles.heroOverlay} />
                    <div className="container">
                        <div className={styles.heroContent}>
                            <Badge className={styles.category}>{post.category}</Badge>
                            <h1 className={styles.title}>{post.title}</h1>

                            <div className={styles.meta}>
                                <div className={styles.metaItem}>
                                    <User size={16} />
                                    <span>{post.author}</span>
                                </div>
                                <div className={styles.metaItem}>
                                    <Calendar size={16} />
                                    <span>{post.date}</span>
                                </div>
                                <div className={styles.metaItem}>
                                    <Clock size={16} />
                                    <span>{post.readTime}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="container">
                    <div className={styles.contentWrapper}>
                        <div className={styles.shareSidebar}>
                            <ShareButtons />
                        </div>

                        <div
                            className={styles.body}
                            dangerouslySetInnerHTML={{ __html: post.content }}
                        />
                    </div>
                </div>
            </article>

            <Footer />
        </main>
    );
}

export async function generateStaticParams() {
    return [
        { slug: 'hidden-gems-himachal' },
        { slug: 'solo-female-travel-guide' },
        { slug: 'budget-kerala-trip' },
        { slug: 'travel-with-strangers' }
    ];
}
