import React from 'react';
import clsx from 'clsx';
import styles from './Badge.module.css';

export type BadgeVariant = 'default' | 'success' | 'warning' | 'error' | 'info' | 'outline';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
    variant?: BadgeVariant;
    children: React.ReactNode;
}

export const Badge = ({ variant = 'default', className, children, ...props }: BadgeProps) => {
    return (
        <span
            className={clsx(styles.badge, styles[variant], className)}
            {...props}
        >
            {children}
        </span>
    );
};
