'use client';

import { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { PageHeader } from '@/components/ui/PageHeader';
import { DestinationCard } from '@/components/marketplace/DestinationCard';
import { Search, Filter } from 'lucide-react';
import styles from './page.module.css';

const destinations = [
    {
        id: '1',
        name: "Manali",
        location: "Himachal Pradesh",
        image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=2070&auto=format&fit=crop",
        price: 12999,
        rating: 4.8,
        reviews: 124,
        slug: "manali"
    },
    {
        id: '2',
        name: "Goa",
        location: "Goa",
        image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?q=80&w=1974&auto=format&fit=crop",
        price: 15499,
        rating: 4.7,
        reviews: 210,
        slug: "goa"
    },
    {
        id: '3',
        name: "Rishikesh",
        location: "Uttarakhand",
        image: "https://images.unsplash.com/photo-1590664216212-62e763768cae?q=80&w=2070&auto=format&fit=crop",
        price: 8999,
        rating: 4.9,
        reviews: 85,
        slug: "rishikesh"
    },
    {
        id: '4',
        name: "Jaipur",
        location: "Rajasthan",
        image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?q=80&w=2070&auto=format&fit=crop",
        price: 10999,
        rating: 4.6,
        reviews: 156,
        slug: "jaipur"
    },
    {
        id: '5',
        name: "Kerala",
        location: "Kerala",
        image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=2070&auto=format&fit=crop",
        price: 18999,
        rating: 4.9,
        reviews: 312,
        slug: "kerala"
    },
    {
        id: '6',
        name: "Ladakh",
        location: "Ladakh",
        image: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?q=80&w=2070&auto=format&fit=crop",
        price: 24999,
        rating: 4.9,
        reviews: 98,
        slug: "ladakh"
    }
];

export default function DestinationsPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedFilter, setSelectedFilter] = useState("All");

    const filteredDestinations = destinations.filter(dest => {
        const matchesSearch = dest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            dest.location.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesSearch;
    });

    return (
        <main>
            <Navbar />
            <PageHeader
                title="Explore Destinations"
                subtitle="Discover the best places to travel with a companion."
                backgroundImage="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop"
            />

            <div className="container">
                <div className={styles.controls}>
                    <div className={styles.searchBar}>
                        <Search className={styles.searchIcon} size={20} />
                        <input
                            type="text"
                            placeholder="Search destinations..."
                            className={styles.searchInput}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className={styles.filters}>
                        <Filter size={20} className={styles.filterIcon} />
                        {["All", "Mountains", "Beaches", "City", "Heritage"].map(filter => (
                            <button
                                key={filter}
                                className={`${styles.filterChip} ${selectedFilter === filter ? styles.activeFilter : ''}`}
                                onClick={() => setSelectedFilter(filter)}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>
                </div>

                <div className={styles.grid}>
                    {filteredDestinations.map(dest => (
                        <DestinationCard key={dest.id} {...dest} />
                    ))}
                </div>
            </div>

            <Footer />
        </main>
    );
}
