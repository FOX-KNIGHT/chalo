export interface Destination {
    id: string;
    name: string;
    slug: string;
    location: string;
    country: string;
    image: string;
    description: string;
    price: number;
    rating: number;
    reviews: number;
    tags: string[];
    travelers: number;
    bestTimeToVisit: string;
    activities: Activity[];
}

export interface Activity {
    id: string;
    name: string;
    description: string;
    duration: string;
    category: 'adventure' | 'culture' | 'relaxation' | 'food' | 'sightseeing';
    price?: number;
}

export interface ItineraryDay {
    day: number;
    date?: Date;
    activities: ItineraryActivity[];
    notes?: string;
}

export interface ItineraryActivity {
    id: string;
    activityId: string;
    activityName: string;
    startTime: string;
    endTime: string;
    notes?: string;
}

export interface TripPlan {
    id: string;
    destinationId: string;
    startDate?: Date;
    endDate?: Date;
    itinerary: ItineraryDay[];
    companions: string[];
    budget?: number;
    createdAt: Date;
    updatedAt: Date;
}

export interface ChatMessage {
    id: string;
    text: string;
    sender: 'user' | 'bot';
    timestamp: Date;
    actions?: QuickAction[];
}

export interface QuickAction {
    id: string;
    label: string;
    action: string;
    icon?: string;
}
