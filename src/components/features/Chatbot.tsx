'use client';

import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, Calendar, Users, MapPin } from 'lucide-react';
import { usePathname } from 'next/navigation';
import styles from './Chatbot.module.css';

interface Message {
    id: string;
    text: string;
    sender: 'user' | 'bot';
    timestamp: Date;
    quickActions?: QuickAction[];
}

interface QuickAction {
    id: string;
    label: string;
    icon: React.ReactNode;
}

const getBotResponse = (userMessage: string, pathname: string): Message => {
    const lowerMessage = userMessage.toLowerCase();
    const isTripPlannerPage = pathname.includes('/trip-planner/');

    let responseText = '';
    let quickActions: QuickAction[] = [];

    // Context-aware responses
    if (isTripPlannerPage) {
        if (lowerMessage.includes('companion') || lowerMessage.includes('friend') || lowerMessage.includes('people')) {
            responseText = "I can help you find travel companions! Based on your trip plan, I'll match you with travelers who have similar interests and schedules. Would you like me to show you potential companions?";
            quickActions = [
                { id: 'find-companions', label: 'Find Companions', icon: <Users size={14} /> },
                { id: 'view-groups', label: 'View Groups', icon: <Users size={14} /> }
            ];
        } else if (lowerMessage.includes('itinerary') || lowerMessage.includes('plan') || lowerMessage.includes('schedule')) {
            responseText = "I can suggest activities for your itinerary! I see you're planning a trip. Would you like me to recommend must-visit places and optimal timing for activities?";
            quickActions = [
                { id: 'suggest-activities', label: 'Suggest Activities', icon: <MapPin size={14} /> },
                { id: 'optimize-schedule', label: 'Optimize Schedule', icon: <Calendar size={14} /> }
            ];
        } else if (lowerMessage.includes('date') || lowerMessage.includes('when')) {
            responseText = "The best time to visit depends on what you want to experience! I can help you choose dates based on weather, festivals, and crowd levels. Have you selected your travel dates yet?";
            quickActions = [
                { id: 'best-time', label: 'Best Time to Visit', icon: <Calendar size={14} /> }
            ];
        } else {
            responseText = "I'm here to help with your trip planning! I can assist with finding companions, suggesting activities, optimizing your itinerary, or answering questions about the destination. What would you like help with?";
            quickActions = [
                { id: 'find-companions', label: 'Find Companions', icon: <Users size={14} /> },
                { id: 'suggest-activities', label: 'Suggest Activities', icon: <MapPin size={14} /> },
                { id: 'best-time', label: 'Best Time', icon: <Calendar size={14} /> }
            ];
        }
    } else {
        // Homepage responses
        if (lowerMessage.includes('how') || lowerMessage.includes('work')) {
            responseText = "Chalo makes trip planning easy! Browse destinations, select your dates, build an itinerary, and find travel companions who share your interests. Ready to start planning?";
            quickActions = [
                { id: 'view-destinations', label: 'View Destinations', icon: <MapPin size={14} /> }
            ];
        } else if (lowerMessage.includes('destination') || lowerMessage.includes('where')) {
            responseText = "We have amazing destinations! From mountain adventures in Manali to beach vibes in Goa, spiritual journeys in Rishikesh, and cultural experiences in Jaipur. Which type of trip interests you?";
            quickActions = [
                { id: 'view-destinations', label: 'Explore Destinations', icon: <MapPin size={14} /> }
            ];
        } else {
            responseText = "Hi! I'm your travel companion assistant. I can help you plan trips, find travel buddies, and create amazing itineraries. What adventure are you planning?";
            quickActions = [
                { id: 'view-destinations', label: 'Browse Destinations', icon: <MapPin size={14} /> },
                { id: 'how-it-works', label: 'How It Works', icon: <Bot size={14} /> }
            ];
        }
    }

    return {
        id: Date.now().toString(),
        text: responseText,
        sender: 'bot',
        timestamp: new Date(),
        quickActions
    };
};

export const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [inputValue, setInputValue] = useState('');
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            text: "Hi there! I'm your travel companion. How can I help you plan your next adventure?",
            sender: 'bot',
            timestamp: new Date(),
            quickActions: [
                { id: 'find-companions', label: 'Find Companions', icon: <Users size={14} /> },
                { id: 'plan-trip', label: 'Plan a Trip', icon: <Calendar size={14} /> },
                { id: 'explore', label: 'Explore Destinations', icon: <MapPin size={14} /> }
            ]
        }
    ]);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const pathname = usePathname();

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    const handleSend = (text?: string) => {
        const messageText = text || inputValue;
        if (!messageText.trim()) return;

        const newMessage: Message = {
            id: Date.now().toString(),
            text: messageText,
            sender: 'user',
            timestamp: new Date()
        };

        setMessages(prev => [...prev, newMessage]);
        setInputValue('');

        // Simulate bot response with context awareness
        setTimeout(() => {
            const botResponse = getBotResponse(messageText, pathname);
            setMessages(prev => [...prev, botResponse]);
        }, 800);
    };

    const handleQuickAction = (actionId: string) => {
        const actionMessages: Record<string, string> = {
            'find-companions': 'I want to find travel companions',
            'plan-trip': 'Help me plan a trip',
            'explore': 'Show me destinations',
            'view-destinations': 'Show me available destinations',
            'suggest-activities': 'Suggest activities for my itinerary',
            'optimize-schedule': 'Help me optimize my schedule',
            'best-time': 'When is the best time to visit?',
            'view-groups': 'Show me travel groups',
            'how-it-works': 'How does Chalo work?'
        };

        const message = actionMessages[actionId] || actionId;
        handleSend(message);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <div className={styles.container}>
            {isOpen && (
                <div className={styles.chatWindow}>
                    <div className={styles.header}>
                        <div className={styles.title}>
                            <Bot size={20} />
                            <span>Travel Assistant</span>
                            <span className={styles.statusDot} />
                        </div>
                        <button
                            className={styles.closeButton}
                            onClick={() => setIsOpen(false)}
                            aria-label="Close chat"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    <div className={styles.messages}>
                        {messages.map((msg) => (
                            <div key={msg.id} className={styles.messageWrapper}>
                                <div
                                    className={`${styles.message} ${msg.sender === 'bot' ? styles.botMessage : styles.userMessage}`}
                                >
                                    {msg.text}
                                </div>
                                {msg.quickActions && msg.quickActions.length > 0 && (
                                    <div className={styles.quickActions}>
                                        {msg.quickActions.map((action) => (
                                            <button
                                                key={action.id}
                                                className={styles.quickActionButton}
                                                onClick={() => handleQuickAction(action.id)}
                                            >
                                                {action.icon}
                                                {action.label}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    <div className={styles.inputArea}>
                        <input
                            type="text"
                            className={styles.input}
                            placeholder="Type a message..."
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyPress={handleKeyPress}
                        />
                        <button
                            className={styles.sendButton}
                            onClick={() => handleSend()}
                            disabled={!inputValue.trim()}
                            aria-label="Send message"
                        >
                            <Send size={18} />
                        </button>
                    </div>
                </div>
            )}

            <button
                className={styles.toggleButton}
                onClick={() => setIsOpen(!isOpen)}
                aria-label={isOpen ? "Close chat" : "Open chat"}
            >
                {isOpen ? <X size={32} /> : <MessageCircle size={32} />}
            </button>
        </div>
    );
};
