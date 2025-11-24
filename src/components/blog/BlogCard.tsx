'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import styles from './BlogCard.module.css';

interface BlogCardProps {
    title: string;
    excerpt: string;
    image: string;
    category: string;
    date: string;
    readTime: string;
    slug: string;
}

export const BlogCard = ({ title, excerpt, image, category, date, readTime, slug }: BlogCardProps) => {
    return (
        <Link href={`/blog/${slug}`} className={styles.link}>
            <Card className={styles.card} hoverable>
                <div className={styles.imageWrapper}>
                    <Image
                        src={image}
                        alt={title}
                        fill
                        className={styles.image}
                        sizes="(max-width: 768px) 100vw, 400px"
                    />
                    <Badge className={styles.category}>{category}</Badge>
                </div>

                <div className={styles.content}>
                    <div className={styles.meta}>
                        <div className={styles.metaItem}>
                            <Calendar size={14} />
                            <span>{date}</span>
                        </div>
                        <div className={styles.metaItem}>
                            <Clock size={14} />
                            <span>{readTime}</span>
                        </div>
                    </div>

                    <h3 className={styles.title}>{title}</h3>
                    <p className={styles.excerpt}>{excerpt}</p>

                    <div className={styles.footer}>
                        <span className={styles.readMore}>
                            Read Article <ArrowRight size={16} />
                        </span>
                    </div>
                </div>
            </Card>
        </Link>
    );
};
