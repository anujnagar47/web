export const CATEGORIES = [
    { id: 'garments', name: 'Garments', image: '/images/garments.jpg' },
    { id: 'handicrafts', name: 'Handicrafts', image: '/images/handicrafts.jpg' },
    { id: 'home-decor', name: 'Home Decor', image: '/images/home-decor.jpg' },
    { id: 'ayurveda', name: 'Ayurveda', image: '/images/ayurveda.jpg' },
    { id: 'toys', name: 'Toys', image: '/images/toys.jpg' },
    { id: 'spices', name: 'Spices', image: '/images/spices.jpg' },
];

export const MOCK_PRODUCTS = [
    {
        id: '1',
        name: 'Banarasi Silk Saree',
        price: 12000,
        state: 'Uttar Pradesh',
        seller: 'Varanasi Weavers Co-op',
        image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80',
        swadeshiRank: 98,
        category: 'garments',
        rating: 4.8,
    },
    {
        id: '2',
        name: 'Blue Pottery Vase',
        price: 2500,
        state: 'Rajasthan',
        seller: 'Jaipur Artisans',
        image: 'https://images.unsplash.com/photo-1590845947698-8924d7409b56?auto=format&fit=crop&q=80',
        swadeshiRank: 95,
        category: 'home-decor',
        rating: 4.6,
    },
    {
        id: '3',
        name: 'Kashmiri Saffron (1g)',
        price: 850,
        state: 'Jammu & Kashmir',
        seller: 'Pampore Spouse',
        image: 'https://images.unsplash.com/photo-1629837583688-66236b2824b4?auto=format&fit=crop&q=80',
        swadeshiRank: 99,
        category: 'spices',
        rating: 4.9,
    },
    {
        id: '4',
        name: 'Channapatna Wooden Toys',
        price: 1200,
        state: 'Karnataka',
        seller: 'Toy Town Crafts',
        image: 'https://images.unsplash.com/photo-1589118949245-7d38baf380d6?auto=format&fit=crop&q=80',
        swadeshiRank: 92,
        category: 'toys',
        rating: 4.5,
    }
];

export const STATE_DETAILS: Record<string, {
    name: string;
    tagline: string;
    description: string;
    heroImage: string;
    story: string;
    famousProducts: string[];
    topSellers: { name: string; rank: number; verified: boolean }[];
}> = {
    rj: {
        name: 'Rajasthan',
        tagline: 'The Land of Kings',
        description: 'Discover the vibrant culture of colors, royalty, and timeless craftsmanship.',
        heroImage: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&q=80',
        story: 'Rajasthan is a land where history is etched in every stone and culture is woven into every thread. From the intricate Blue Pottery of Jaipur to the majestic Bandhani textiles of Jodhpur, the state is a living museum of India\'s artisanal heritage. For centuries, makers here have perfected the art of transforming raw materials into masterpieces—block printing that tells stories of nature, leatherwork that survives the desert heat, and jewelry that adorned queens. Shopping from Rajasthan means supporting a legacy that has survived wars, droughts, and time itself.',
        famousProducts: ['Blue Pottery', 'Bandhani Sarees', 'Mojari Footwear', 'Block Print Fabric'],
        topSellers: [
            { name: 'Jaipur Artisans Collective', rank: 98, verified: true },
            { name: 'Jodhpur Leather Works', rank: 94, verified: true },
            { name: 'Udaipur Stone Crafts', rank: 96, verified: true },
        ]
    },
    up: {
        name: 'Uttar Pradesh',
        tagline: 'The Heartland of Heritage',
        description: 'Home to the finest silk weavers and metal artisans in the world.',
        heroImage: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&q=80',
        story: 'Uttar Pradesh stands as the guardian of India\'s most refined crafts. In the narrow lanes of Varanasi, weavers create Banarasi silk sarees that are poetry in gold and silver threads—a tradition said to be as old as the city itself. In Moradabad, brass is shaped into gleaming artifacts, while Lucknow keeps the delicate art of Chikankari embroidery alive. When you choose a product from UP, you are holding a piece of history, crafted with techniques passed down through generations of families dedicated to perfection.',
        famousProducts: ['Banarasi Silk', 'Chikankari Embroidery', 'Moradabad Brass', 'Firozabad Glass'],
        topSellers: [
            { name: 'Varanasi Weavers Co-op', rank: 99, verified: true },
            { name: 'Awadh Chikan House', rank: 97, verified: true },
        ]
    }
};
