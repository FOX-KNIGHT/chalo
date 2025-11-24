'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import styles from './Accordion.module.css';
import clsx from 'clsx';

interface AccordionItem {
    title: string;
    content: React.ReactNode;
}

interface AccordionProps {
    items: AccordionItem[];
}

export const Accordion = ({ items }: AccordionProps) => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleItem = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className={styles.accordion}>
            {items.map((item, index) => (
                <div key={index} className={styles.item}>
                    <button
                        className={styles.trigger}
                        onClick={() => toggleItem(index)}
                        aria-expanded={openIndex === index}
                    >
                        <span className={styles.title}>{item.title}</span>
                        {openIndex === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                    </button>
                    <div
                        className={clsx(styles.content, openIndex === index && styles.open)}
                        aria-hidden={openIndex !== index}
                    >
                        <div className={styles.innerContent}>
                            {item.content}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};
