'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { AlertTriangle, RefreshCw } from 'lucide-react';
import styles from './error.module.css';

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error(error);
    }, [error]);

    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <div className={styles.iconWrapper}>
                    <AlertTriangle size={48} className={styles.icon} />
                </div>

                <h2 className={styles.title}>Something went wrong!</h2>
                <p className={styles.description}>
                    We encountered an unexpected error. Our team has been notified.
                </p>

                <Button
                    onClick={reset}
                    leftIcon={<RefreshCw size={18} />}
                >
                    Try again
                </Button>
            </div>
        </div>
    );
}
