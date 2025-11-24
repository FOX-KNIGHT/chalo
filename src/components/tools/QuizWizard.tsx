'use client';

import React, { useState } from 'react';
import { ArrowRight, Check, MapPin, Calendar, DollarSign, User } from 'lucide-react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import styles from './QuizWizard.module.css';
import clsx from 'clsx';

const steps = [
    {
        id: 'destination',
        question: "Where do you want to go?",
        options: ["Mountains", "Beaches", "City", "Offbeat"],
        icon: <MapPin size={24} />
    },
    {
        id: 'dates',
        question: "When are you planning to travel?",
        options: ["This Month", "Next Month", "In 3 Months", "Flexible"],
        icon: <Calendar size={24} />
    },
    {
        id: 'budget',
        question: "What's your budget style?",
        options: ["Budget", "Mid-range", "Luxury", "Flexible"],
        icon: <DollarSign size={24} />
    },
    {
        id: 'style',
        question: "What's your travel vibe?",
        options: ["Relaxed", "Adventure", "Party", "Cultural"],
        icon: <User size={24} />
    }
];

export const QuizWizard = () => {
    const [currentStep, setCurrentStep] = useState(0);
    const [answers, setAnswers] = useState<Record<string, string>>({});
    const [isSearching, setIsSearching] = useState(false);
    const [isComplete, setIsComplete] = useState(false);

    const handleOptionSelect = (option: string) => {
        const stepId = steps[currentStep].id;
        setAnswers(prev => ({ ...prev, [stepId]: option }));
    };

    const handleNext = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(prev => prev + 1);
        } else {
            setIsSearching(true);
            setTimeout(() => {
                setIsSearching(false);
                setIsComplete(true);
            }, 2000);
        }
    };

    if (isComplete) {
        return (
            <Card className={styles.resultCard}>
                <div className={styles.successIcon}>
                    <Check size={48} />
                </div>
                <h2 className={styles.resultTitle}>We found 12 matches!</h2>
                <p className={styles.resultText}>
                    Based on your preferences for <strong>{answers.destination}</strong> and <strong>{answers.style}</strong> vibe.
                </p>
                <Button size="lg" fullWidth>View Companions</Button>
            </Card>
        );
    }

    if (isSearching) {
        return (
            <Card className={styles.loadingCard}>
                <div className={styles.spinner} />
                <p className={styles.loadingText}>Finding your perfect travel buddy...</p>
            </Card>
        );
    }

    const step = steps[currentStep];
    const currentAnswer = answers[step.id];

    return (
        <div className={styles.wizard}>
            <div className={styles.progress}>
                <div
                    className={styles.progressBar}
                    style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
                />
            </div>

            <Card className={styles.card}>
                <div className={styles.header}>
                    <div className={styles.iconWrapper}>{step.icon}</div>
                    <span className={styles.stepIndicator}>Step {currentStep + 1} of {steps.length}</span>
                </div>

                <h2 className={styles.question}>{step.question}</h2>

                <div className={styles.options}>
                    {step.options.map((option) => (
                        <button
                            key={option}
                            className={clsx(
                                styles.option,
                                currentAnswer === option && styles.selected
                            )}
                            onClick={() => handleOptionSelect(option)}
                        >
                            {option}
                        </button>
                    ))}
                </div>

                <div className={styles.footer}>
                    <Button
                        onClick={handleNext}
                        disabled={!currentAnswer}
                        rightIcon={<ArrowRight size={16} />}
                        fullWidth
                    >
                        {currentStep === steps.length - 1 ? "Find Matches" : "Next"}
                    </Button>
                </div>
            </Card>
        </div>
    );
};
