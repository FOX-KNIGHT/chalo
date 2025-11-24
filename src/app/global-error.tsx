'use client';

import { useEffect } from 'react';
import styles from './error.module.css';

export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <html>
            <body>
                <div className={styles.container} style={{ height: '100vh' }}>
                    <div className={styles.content}>
                        <h2 className={styles.title}>Critical Error</h2>
                        <p className={styles.description}>
                            A critical error occurred. Please refresh the page.
                        </p>
                        <button
                            onClick={() => window.location.reload()}
                            style={{
                                padding: '10px 20px',
                                backgroundColor: 'black',
                                color: 'white',
                                border: 'none',
                                borderRadius: '4px',
                                cursor: 'pointer'
                            }}
                        >
                            Refresh Page
                        </button>
                    </div>
                </div>
            </body>
        </html>
    );
}
