import { LegalLayout } from '@/components/legal/LegalLayout';

export default function PrivacyPolicyPage() {
    return (
        <LegalLayout title="Privacy Policy" lastUpdated="November 22, 2024">
            <p>At Chal Saathi, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy outlines how we collect, use, and safeguard your data in compliance with the Digital Personal Data Protection (DPDP) Act, 2023.</p>

            <h2>1. Information We Collect</h2>
            <p>We collect information that you provide directly to us, such as when you create an account, update your profile, or book a trip. This may include:</p>
            <ul>
                <li>Name, email address, and phone number</li>
                <li>Government-issued ID for verification (Aadhar/Passport)</li>
                <li>Profile information (bio, preferences, travel history)</li>
                <li>Payment information (processed securely by third-party providers)</li>
            </ul>

            <h2>2. How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul>
                <li>Provide, maintain, and improve our services</li>
                <li>Process transactions and send related information</li>
                <li>Verify your identity and build trust within the community</li>
                <li>Send you technical notices, updates, and support messages</li>
            </ul>

            <h2>3. Data Sharing and Disclosure</h2>
            <p>We do not sell your personal data. We may share your information in the following circumstances:</p>
            <ul>
                <li>With other users (e.g., hosts or travel companions) as necessary for your bookings</li>
                <li>With third-party service providers (e.g., payment processors, cloud storage)</li>
                <li>To comply with legal obligations or protect our rights</li>
            </ul>

            <h2>4. Your Rights</h2>
            <p>Under the DPDP Act, you have the right to:</p>
            <ul>
                <li>Access and review your personal data</li>
                <li>Correct or update inaccurate information</li>
                <li>Request deletion of your data (Right to be Forgotten)</li>
                <li>Withdraw consent for data processing</li>
            </ul>

            <h2>5. Contact Us</h2>
            <p>If you have any questions about this Privacy Policy, please contact our Grievance Officer at privacy@chalsaathi.com.</p>
        </LegalLayout>
    );
}
