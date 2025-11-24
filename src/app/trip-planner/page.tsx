import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PageHeader } from '@/components/ui/PageHeader';
import { TripPlanner } from '@/components/tools/TripPlanner';
import styles from './page.module.css';

export default function TripPlannerPage() {
    return (
        <main>
            <Navbar />
            <PageHeader
                title="Trip Planner"
                subtitle="Create your perfect itinerary in minutes."
                backgroundImage="https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=2070&auto=format&fit=crop"
            />

            <div className="container">
                <div className={styles.content}>
                    <TripPlanner />
                </div>
            </div>

            <Footer />
        </main>
    );
}
