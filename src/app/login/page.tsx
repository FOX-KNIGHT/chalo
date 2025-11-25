import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export default function Login() {
    return (
        <main>
            <Navbar />
            <div className="container" style={{ padding: '4rem 1rem', minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', textAlign: 'center' }}>
                <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'var(--primary)' }}>Log In</h1>
                <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)' }}>Access your account. Coming soon!</p>
            </div>
            <Footer />
        </main>
    );
}
