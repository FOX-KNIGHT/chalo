import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PageHeader } from '@/components/ui/PageHeader';
import { Accordion } from '@/components/ui/Accordion';
import styles from './page.module.css';

const faqs = [
    {
        title: "Is Chal Saathi safe for solo female travelers?",
        content: "Absolutely. Safety is our #1 priority. We require Government ID verification for all users, offer 'Women Only' trip options, and have a 24/7 emergency support team."
    },
    {
        title: "How does the matching algorithm work?",
        content: "Our algorithm analyzes your travel style, budget, interests, and personality traits to suggest compatible companions. You can chat with matches before deciding to travel together."
    },
    {
        title: "Is there a fee to use Chal Saathi?",
        content: "Basic matching is free! We offer a Premium subscription for advanced features like unlimited messaging, verified badges, and exclusive deals."
    },
    {
        title: "What happens if my companion cancels?",
        content: "We understand plans change. Our platform helps you find a replacement companion quickly. For booked trips, our cancellation policy ensures fair refunds."
    },
    {
        title: "How do I verify my profile?",
        content: "Go to your profile settings and upload a clear photo of your Aadhar card or Passport. Our team will verify it within 24 hours."
    }
];

export default function FAQPage() {
    return (
        <main>
            <Navbar />
            <PageHeader
                title="Frequently Asked Questions"
                subtitle="Find answers to common questions about Chal Saathi."
                backgroundImage="https://images.unsplash.com/photo-1516939884455-1445c8652f83?q=80&w=1974&auto=format&fit=crop"
            />

            <div className="container">
                <div className={styles.content}>
                    <Accordion items={faqs} />
                </div>
            </div>

            <Footer />
        </main>
    );
}
