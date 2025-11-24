'use client';

import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PageHeader } from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { BookingSummary } from '@/components/booking/BookingSummary';
import { PaymentPlaceholder } from '@/components/booking/PaymentPlaceholder';
import { CheckCircle, Calendar, Users, Hotel, ArrowRight, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import styles from './page.module.css';
import clsx from 'clsx';

const steps = ["Selection", "Details", "Payment", "Confirmation"];

export default function BookingPage() {
    const [currentStep, setCurrentStep] = useState(0);
    const [isProcessing, setIsProcessing] = useState(false);

    const handleNext = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(prev => prev + 1);
        }
    };

    const handleBack = () => {
        if (currentStep > 0) {
            setCurrentStep(prev => prev - 1);
        }
    };

    const handlePayment = () => {
        setIsProcessing(true);
        setTimeout(() => {
            setIsProcessing(false);
            setCurrentStep(3); // Move to Confirmation
        }, 2000);
    };

    const renderStepContent = () => {
        switch (currentStep) {
            case 0:
                return (
                    <div className={styles.stepContent}>
                        <h2 className={styles.stepTitle}>Select Dates & Travelers</h2>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Travel Dates</label>
                            <div className={styles.inputWrapper}>
                                <Calendar className={styles.inputIcon} size={20} />
                                <input type="date" className={styles.input} />
                            </div>
                        </div>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Number of Travelers</label>
                            <div className={styles.inputWrapper}>
                                <Users className={styles.inputIcon} size={20} />
                                <select className={styles.input}>
                                    <option>1 Traveler</option>
                                    <option>2 Travelers</option>
                                    <option>3 Travelers</option>
                                    <option>4+ Travelers</option>
                                </select>
                            </div>
                        </div>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Accommodation Preference</label>
                            <div className={styles.radioGroup}>
                                <label className={styles.radioLabel}>
                                    <input type="radio" name="hotel" defaultChecked /> Standard Hotel
                                </label>
                                <label className={styles.radioLabel}>
                                    <input type="radio" name="hotel" /> Luxury Resort (+₹5000)
                                </label>
                                <label className={styles.radioLabel}>
                                    <input type="radio" name="hotel" /> Hostel / Dorm (-₹2000)
                                </label>
                            </div>
                        </div>
                    </div>
                );
            case 1:
                return (
                    <div className={styles.stepContent}>
                        <h2 className={styles.stepTitle}>Traveler Details</h2>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Full Name</label>
                            <input type="text" className={styles.input} placeholder="As per ID proof" />
                        </div>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Email Address</label>
                            <input type="email" className={styles.input} placeholder="For booking confirmation" />
                        </div>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Phone Number</label>
                            <input type="tel" className={styles.input} placeholder="+91 98765 43210" />
                        </div>
                        <div className={styles.formGroup}>
                            <label className={styles.label}>Special Requests</label>
                            <textarea className={styles.textarea} rows={3} placeholder="Dietary restrictions, accessibility needs, etc." />
                        </div>
                    </div>
                );
            case 2:
                return (
                    <div className={styles.stepContent}>
                        <h2 className={styles.stepTitle}>Payment</h2>
                        <PaymentPlaceholder onPay={handlePayment} />
                    </div>
                );
            case 3:
                return (
                    <div className={styles.confirmation}>
                        <div className={styles.successIcon}>
                            <CheckCircle size={64} />
                        </div>
                        <h2 className={styles.successTitle}>Booking Confirmed!</h2>
                        <p className={styles.successText}>
                            Your trip to Manali is locked in. We've sent a confirmation email with all the details.
                        </p>
                        <div className={styles.bookingRef}>
                            <span>Booking Reference:</span>
                            <strong>#CS-8829-MNL</strong>
                        </div>
                        <Link href="/trip-planner">
                            <Button size="lg">Plan Your Itinerary</Button>
                        </Link>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <main>
            <Navbar />
            <PageHeader
                title="Complete Your Booking"
                backgroundImage="https://images.unsplash.com/photo-1488646953014-85cb44e25828?q=80&w=2070&auto=format&fit=crop"
            />

            <div className="container">
                <div className={styles.layout}>
                    {/* Main Wizard Area */}
                    <div className={styles.mainCol}>
                        {/* Progress Stepper */}
                        <div className={styles.stepper}>
                            {steps.map((step, index) => (
                                <div key={step} className={clsx(styles.stepItem, index <= currentStep && styles.activeStep)}>
                                    <div className={styles.stepCircle}>{index + 1}</div>
                                    <span className={styles.stepLabel}>{step}</span>
                                    {index < steps.length - 1 && <div className={styles.stepLine} />}
                                </div>
                            ))}
                        </div>

                        <Card className={styles.wizardCard}>
                            {renderStepContent()}

                            {currentStep < 3 && currentStep !== 2 && (
                                <div className={styles.actions}>
                                    <Button
                                        variant="outline"
                                        onClick={handleBack}
                                        disabled={currentStep === 0}
                                        leftIcon={<ArrowLeft size={16} />}
                                    >
                                        Back
                                    </Button>
                                    <Button
                                        onClick={handleNext}
                                        rightIcon={<ArrowRight size={16} />}
                                    >
                                        Continue
                                    </Button>
                                </div>
                            )}
                            {currentStep === 2 && (
                                <div className={styles.actions}>
                                    <Button
                                        variant="outline"
                                        onClick={handleBack}
                                        leftIcon={<ArrowLeft size={16} />}
                                    >
                                        Back
                                    </Button>
                                </div>
                            )}
                        </Card>
                    </div>

                    {/* Sidebar Summary */}
                    {currentStep < 3 && (
                        <div className={styles.sidebarCol}>
                            <BookingSummary
                                destination="Manali Adventure"
                                dates="Oct 15 - Oct 20"
                                travelers={2}
                                basePrice={25998}
                                tax={4680}
                                total={30678}
                            />
                        </div>
                    )}
                </div>
            </div>

            <Footer />
        </main>
    );
}
