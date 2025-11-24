'use client';

import React from 'react';
import { Facebook, Twitter, Linkedin, Link as LinkIcon } from 'lucide-react';
import styles from './ShareButtons.module.css';

export const ShareButtons = () => {
    const handleShare = (platform: string) => {
        // Mock share functionality
        console.log(`Sharing to ${platform}`);
        alert(`Shared to ${platform}!`);
    };

    return (
        <div className={styles.container}>
            <span className={styles.label}>Share:</span>
            <div className={styles.buttons}>
                <button className={styles.btn} onClick={() => handleShare('Twitter')} aria-label="Share on Twitter">
                    <Twitter size={18} />
                </button>
                <button className={styles.btn} onClick={() => handleShare('Facebook')} aria-label="Share on Facebook">
                    <Facebook size={18} />
                </button>
                <button className={styles.btn} onClick={() => handleShare('LinkedIn')} aria-label="Share on LinkedIn">
                    <Linkedin size={18} />
                </button>
                <button className={styles.btn} onClick={() => handleShare('Copy Link')} aria-label="Copy Link">
                    <LinkIcon size={18} />
                </button>
            </div>
        </div>
    );
};
