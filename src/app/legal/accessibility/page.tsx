import { LegalLayout } from '@/components/legal/LegalLayout';

export default function AccessibilityPage() {
    return (
        <LegalLayout title="Accessibility Statement" lastUpdated="November 22, 2024">
            <p>Chal Saathi is committed to ensuring digital accessibility for people with disabilities. We are continually improving the user experience for everyone and applying the relevant accessibility standards.</p>

            <h2>Conformance Status</h2>
            <p>The Web Content Accessibility Guidelines (WCAG) defines requirements for designers and developers to improve accessibility for people with disabilities. It defines three levels of conformance: Level A, Level AA, and Level AAA.</p>
            <p>Chal Saathi is partially conformant with WCAG 2.2 level AA. Partially conformant means that some parts of the content do not fully conform to the accessibility standard.</p>

            <h2>Feedback</h2>
            <p>We welcome your feedback on the accessibility of Chal Saathi. Please let us know if you encounter accessibility barriers on our platform:</p>
            <ul>
                <li>E-mail: accessibility@chalsaathi.com</li>
                <li>Phone: +91 98765 43210</li>
            </ul>
            <p>We try to respond to feedback within 2 business days.</p>

            <h2>Technical Specifications</h2>
            <p>Accessibility of Chal Saathi relies on the following technologies to work with the particular combination of web browser and any assistive technologies or plugins installed on your computer:</p>
            <ul>
                <li>HTML</li>
                <li>WAI-ARIA</li>
                <li>CSS</li>
                <li>JavaScript</li>
            </ul>

            <h2>Assessment Approach</h2>
            <p>Chal Saathi assessed the accessibility of the website by the following approaches:</p>
            <ul>
                <li>Self-evaluation</li>
            </ul>
        </LegalLayout>
    );
}
