import { Destination } from '@/types/trip';

export const destinations: Destination[] = [
    {
        id: '1',
        name: 'Manali',
        slug: 'manali',
        location: 'Himachal Pradesh',
        country: 'India',
        image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=2070&auto=format&fit=crop',
        description: 'A stunning hill station nestled in the mountains of Himachal Pradesh, perfect for adventure seekers and nature lovers.',
        price: 15000,
        rating: 4.8,
        reviews: 342,
        tags: ['Mountains', 'Adventure', 'Snow'],
        travelers: 124,
        bestTimeToVisit: 'October to June',
        activities: [
            {
                id: 'a1',
                name: 'Solang Valley Adventure',
                description: 'Experience paragliding, zorbing, and skiing in the beautiful Solang Valley',
                duration: '4-5 hours',
                category: 'adventure',
                price: 2500
            },
            {
                id: 'a2',
                name: 'Rohtang Pass Excursion',
                description: 'Visit the breathtaking Rohtang Pass and enjoy snow activities',
                duration: 'Full day',
                category: 'sightseeing',
                price: 3000
            },
            {
                id: 'a3',
                name: 'Old Manali Cafe Hopping',
                description: 'Explore the vibrant cafe culture and local cuisine',
                duration: '3-4 hours',
                category: 'food',
                price: 1000
            },
            {
                id: 'a4',
                name: 'Hadimba Temple Visit',
                description: 'Visit the ancient wooden temple surrounded by cedar forests',
                duration: '2 hours',
                category: 'culture',
                price: 0
            }
        ]
    },
    {
        id: '2',
        name: 'Goa',
        slug: 'goa',
        location: 'Goa',
        country: 'India',
        image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1974&auto=format&fit=crop',
        description: 'India\'s beach paradise with golden sands, vibrant nightlife, and Portuguese heritage.',
        price: 12000,
        rating: 4.7,
        reviews: 528,
        tags: ['Beaches', 'Party', 'Water Sports'],
        travelers: 89,
        bestTimeToVisit: 'November to February',
        activities: [
            {
                id: 'g1',
                name: 'Beach Hopping',
                description: 'Visit Baga, Calangute, and Anjuna beaches',
                duration: 'Full day',
                category: 'relaxation',
                price: 500
            },
            {
                id: 'g2',
                name: 'Water Sports Package',
                description: 'Jet skiing, parasailing, and banana boat rides',
                duration: '3-4 hours',
                category: 'adventure',
                price: 3500
            },
            {
                id: 'g3',
                name: 'Old Goa Heritage Tour',
                description: 'Explore Portuguese churches and colonial architecture',
                duration: '4 hours',
                category: 'culture',
                price: 800
            },
            {
                id: 'g4',
                name: 'Sunset Cruise',
                description: 'Romantic sunset cruise on the Mandovi River',
                duration: '2 hours',
                category: 'relaxation',
                price: 1500
            }
        ]
    },
    {
        id: '3',
        name: 'Rishikesh',
        slug: 'rishikesh',
        location: 'Uttarakhand',
        country: 'India',
        image: 'https://images.unsplash.com/photo-1590664216212-62e763768cae?q=80&w=2070&auto=format&fit=crop',
        description: 'The yoga capital of the world, offering spiritual experiences and thrilling river rafting.',
        price: 8000,
        rating: 4.6,
        reviews: 267,
        tags: ['Spirituality', 'Rafting', 'Yoga'],
        travelers: 56,
        bestTimeToVisit: 'September to November, March to May',
        activities: [
            {
                id: 'r1',
                name: 'White Water Rafting',
                description: 'Experience thrilling rapids on the Ganges',
                duration: '3-4 hours',
                category: 'adventure',
                price: 1500
            },
            {
                id: 'r2',
                name: 'Yoga and Meditation Session',
                description: 'Morning yoga session by the Ganges',
                duration: '2 hours',
                category: 'relaxation',
                price: 500
            },
            {
                id: 'r3',
                name: 'Beatles Ashram Tour',
                description: 'Visit the famous ashram where The Beatles stayed',
                duration: '2 hours',
                category: 'culture',
                price: 600
            },
            {
                id: 'r4',
                name: 'Bungee Jumping',
                description: 'India\'s highest bungee jumping experience',
                duration: '1 hour',
                category: 'adventure',
                price: 3500
            }
        ]
    },
    {
        id: '4',
        name: 'Jaipur',
        slug: 'jaipur',
        location: 'Rajasthan',
        country: 'India',
        image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=2070&auto=format&fit=crop',
        description: 'The Pink City showcasing royal palaces, magnificent forts, and rich Rajasthani culture.',
        price: 10000,
        rating: 4.7,
        reviews: 412,
        tags: ['Culture', 'History', 'Architecture'],
        travelers: 42,
        bestTimeToVisit: 'November to February',
        activities: [
            {
                id: 'j1',
                name: 'Amber Fort Tour',
                description: 'Explore the majestic Amber Fort with elephant ride',
                duration: '3-4 hours',
                category: 'sightseeing',
                price: 1200
            },
            {
                id: 'j2',
                name: 'City Palace Visit',
                description: 'Discover the royal residence and museum',
                duration: '2-3 hours',
                category: 'culture',
                price: 700
            },
            {
                id: 'j3',
                name: 'Rajasthani Cuisine Tour',
                description: 'Food walk through local markets and restaurants',
                duration: '3 hours',
                category: 'food',
                price: 1500
            },
            {
                id: 'j4',
                name: 'Hawa Mahal & Markets',
                description: 'Visit the iconic Palace of Winds and shop in bazaars',
                duration: '3 hours',
                category: 'sightseeing',
                price: 500
            }
        ]
    }
];

export const getDestinationBySlug = (slug: string): Destination | undefined => {
    return destinations.find(dest => dest.slug === slug);
};

export const getDestinationById = (id: string): Destination | undefined => {
    return destinations.find(dest => dest.id === id);
};
