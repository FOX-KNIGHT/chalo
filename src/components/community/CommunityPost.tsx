'use client';

import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Heart, MessageCircle, Share2, MoreHorizontal } from 'lucide-react';
import Image from 'next/image';
import styles from './CommunityPost.module.css';
import clsx from 'clsx';

interface CommunityPostProps {
    id: string;
    author: {
        name: string;
        avatar: string;
        isVerified?: boolean;
    };
    content: string;
    image?: string;
    tags: string[];
    likes: number;
    comments: number;
    timestamp: string;
}

export const CommunityPost = ({ author, content, image, tags, likes, comments, timestamp }: CommunityPostProps) => {
    const [isLiked, setIsLiked] = useState(false);
    const [likeCount, setLikeCount] = useState(likes);

    const handleLike = () => {
        if (isLiked) {
            setLikeCount(prev => prev - 1);
        } else {
            setLikeCount(prev => prev + 1);
        }
        setIsLiked(!isLiked);
    };

    return (
        <Card className={styles.post}>
            <div className={styles.header}>
                <div className={styles.authorInfo}>
                    <div className={styles.avatar}>
                        <Image src={author.avatar} alt={author.name} width={40} height={40} className={styles.avatarImg} />
                    </div>
                    <div>
                        <div className={styles.authorNameRow}>
                            <span className={styles.authorName}>{author.name}</span>
                            {author.isVerified && <Badge variant="success" className={styles.verifiedBadge}>Verified</Badge>}
                        </div>
                        <span className={styles.timestamp}>{timestamp}</span>
                    </div>
                </div>
                <button className={styles.moreBtn} aria-label="More options">
                    <MoreHorizontal size={20} />
                </button>
            </div>

            <div className={styles.content}>
                <p className={styles.text}>{content}</p>
                {image && (
                    <div className={styles.imageWrapper}>
                        <Image src={image} alt="Post content" fill className={styles.postImage} />
                    </div>
                )}
                <div className={styles.tags}>
                    {tags.map(tag => (
                        <span key={tag} className={styles.tag}>#{tag}</span>
                    ))}
                </div>
            </div>

            <div className={styles.footer}>
                <button
                    className={clsx(styles.actionBtn, isLiked && styles.liked)}
                    onClick={handleLike}
                >
                    <Heart size={20} fill={isLiked ? "currentColor" : "none"} />
                    <span>{likeCount}</span>
                </button>
                <button className={styles.actionBtn}>
                    <MessageCircle size={20} />
                    <span>{comments}</span>
                </button>
                <button className={styles.actionBtn}>
                    <Share2 size={20} />
                    <span>Share</span>
                </button>
            </div>
        </Card>
    );
};
