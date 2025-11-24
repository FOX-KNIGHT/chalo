import React from 'react';
import styles from './PageHeader.module.css';

interface PageHeaderProps {
    title: string;
    subtitle?: string;
    backgroundImage?: string;
}

export const PageHeader = ({ title, subtitle, backgroundImage }: PageHeaderProps) => {
    const style = backgroundImage
        ? { backgroundImage: `url(${backgroundImage})` }
        : undefined;

    return (
        <div className={styles.header} style={style}>
            <div className={styles.overlay} />
            <div className="container">
                <div className={styles.content}>
                    <h1 className={styles.title}>{title}</h1>
                    {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
                </div>
            </div>
        </div>
    );
};
