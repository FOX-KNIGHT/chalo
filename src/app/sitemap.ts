import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://chalsaathi.com';

    // Static routes
    const routes = [
        '',
        '/about',
        '/contact',
        '/safety',
        '/faq',
        '/quiz',
        '/trip-planner',
        '/destinations',
        '/blog',
        '/community',
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'daily' as const,
        priority: route === '' ? 1 : 0.8,
    }));

    // Dynamic routes (mocked for now)
    const destinations = ['manali', 'goa', 'rishikesh'].map((slug) => ({
        url: `${baseUrl}/destinations/${slug}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.9,
    }));

    const blogPosts = ['hidden-gems-himachal', 'solo-female-travel-guide'].map((slug) => ({
        url: `${baseUrl}/blog/${slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.7,
    }));

    return [...routes, ...destinations, ...blogPosts];
}
