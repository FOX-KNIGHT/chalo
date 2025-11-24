import { LegalLayout } from '@/components/legal/LegalLayout';

export default function TermsPage() {
    return (
        <LegalLayout title="Terms of Service" lastUpdated="November 22, 2024">
            <p>Welcome to Chal Saathi. By accessing or using our website, you agree to be bound by these Terms of Service.</p>

            <h2>1. Acceptance of Terms</h2>
            <p>By creating an account or using our services, you agree to comply with these Terms and all applicable laws and regulations.</p>

            <h2>2. User Conduct</h2>
            <p>You agree not to:</p>
            <ul>
                <li>Use the platform for any illegal or unauthorized purpose</li>
                <li>Harass, abuse, or harm another person</li>
                <li>Impersonate any person or entity</li>
                <li>Interfere with the security or operation of the platform</li>
            </ul>

            <h2>3. Bookings and Payments</h2>
            <p>All bookings are subject to availability and confirmation by the host. Payments are processed securely. Cancellation policies vary by booking and are displayed at the time of purchase.</p>

            <h2>4. Content and Intellectual Property</h2>
            <p>You retain ownership of the content you post (e.g., photos, reviews), but you grant us a license to use, display, and distribute it on our platform.</p>

            <h2>5. Limitation of Liability</h2>
            <p>Chal Saathi is not liable for any indirect, incidental, or consequential damages arising from your use of the platform or any trips booked through it.</p>

            <h2>6. Termination</h2>
            <p>We reserve the right to suspend or terminate your account if you violate these Terms or engage in harmful conduct.</p>
        </LegalLayout>
    );
}
