import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { QuizWizard } from '@/components/tools/QuizWizard';
import styles from './page.module.css';

export default function QuizPage() {
    return (
        <main className={styles.main}>
            <Navbar />

            <div className={styles.container}>
                <div className={styles.content}>
                    <h1 className={styles.title}>Find Your Travel Companion</h1>
                    <p className={styles.subtitle}>
                        Answer a few quick questions and we'll match you with travelers who share your vibe.
                    </p>
                    <QuizWizard />
                </div>
            </div>

            <Footer />
        </main>
    );
}
