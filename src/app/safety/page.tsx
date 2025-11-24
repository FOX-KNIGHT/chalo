import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PageHeader } from '@/components/ui/PageHeader';
import { ShieldCheck, Lock, Phone, UserCheck } from 'lucide-react';
import styles from './page.module.css';

const safetyFeatures = [
    {
        icon: <UserCheck size={32} />,
        title: "Identity Verification",
        description: "Every user must verify their identity using Government ID (Aadhar/Passport) before they can book a trip or contact others."
    },
    {
        icon: <ShieldCheck size={32} />,
        title: "Traveler Pledge",
        description: "All members sign our Community Safety Pledge, committing to respectful and responsible behavior."
    },
    {
        icon: <Lock size={32} />,
        title: "Data Privacy",
        description: "Your personal data is encrypted and stored securely. We are fully compliant with the DPDP Act."
    },
    {
        icon: <Phone size={32} />,
        title: "24/7 Support",
        description: "Our emergency support team is available round the clock to assist you during your trip."
    }
];

export default function SafetyPage() {
    return (
        <main>
            <Navbar />
            <PageHeader
                title="Safety First"
                subtitle="Your safety is our absolute priority. Here's how we ensure it."
                backgroundImage="https://images.unsplash.com/photo-1464207687429-7505649dae38?q=80&w=2073&auto=format&fit=crop"
            />

            <div className="container">
                <section className={styles.intro}>
                    <p className={styles.introText}>
                        At Chal Saathi, we understand that trust is the foundation of any great journey. We've built a comprehensive Trust Architecture to ensure you can explore the world with confidence.
                    </p>
                </section>

                <section className={styles.grid}>
                    {safetyFeatures.map((feature, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.iconWrapper}>
                                {feature.icon}
                            </div>
                            <h3 className={styles.cardTitle}>{feature.title}</h3>
                            <p className={styles.cardDescription}>{feature.description}</p>
                        </div>
                    ))}
                </section>

                <section className={styles.pledgeSection}>
                    <div className={styles.pledgeContainer}>
                        <h2 className={styles.pledgeTitle}>The Traveler Pledge</h2>
                        <p className={styles.pledgeText}>
                            "I pledge to be a responsible traveler. I will respect my companions, the local culture, and the environment. I understand that my safety and the safety of others is a shared responsibility."
                        </p>
                    </div>
                </section>
            </div>

            <Footer />
        </main>
    );
}
