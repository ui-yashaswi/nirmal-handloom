export const categories = [
    {
        id: 1,
        name: 'Banarsi Silk',
        image: '/assets/saree_model_1.png',
        description: 'The pride of Varanasi, known for gold and silver brocade.',
    },
    {
        id: 2,
        name: 'Kanjivaram',
        image: '/assets/saree_model_2.png',
        description: 'Woven from pure mulberry silk, a symbol of royalty.',
    },
    {
        id: 3,
        name: 'Patola',
        image: '/assets/saree_model_1.png', // Placeholder reuse
        description: 'Double ikat woven saree, usually made from silk.',
    },
    {
        id: 4,
        name: 'Chanderi',
        image: '/assets/saree_model_2.png', // Placeholder reuse
        description: 'Traditional ethnic fabric characterized by its lightweight.',
    },
];

export const products = [
    {
        id: 1,
        name: 'Royal Red Banarsi',
        category: 'Banarsi',
        price: 12999,
        discount: 20,
        image: '/assets/saree_model_1.png',
        rating: 4.8,
    },
    {
        id: 2,
        name: 'Midnight Blue Silk',
        category: 'Silk',
        price: 8999,
        discount: 15,
        image: '/assets/saree_model_2.png',
        rating: 4.9,
    },
    {
        id: 3,
        name: 'Golden Patola',
        category: 'Patola',
        price: 25000,
        discount: 10,
        image: '/assets/saree_model_1.png', // Placeholder
        rating: 5.0,
    },
    {
        id: 4,
        name: 'Emerald Green Cotton',
        category: 'Cotton',
        price: 4500,
        discount: 0,
        image: '/assets/saree_model_2.png', // Placeholder
        rating: 4.5,
    },
];

export const reviews = [
    {
        id: 1,
        name: 'Aditi Sharma',
        comment: 'The quality of the Banarsi saree is unmatched. Felt like a queen wearing it!',
        rating: 5,
        location: 'Mumbai',
    },
    {
        id: 2,
        name: 'Priya Patel',
        comment: 'Beautiful collection and excellent customer service. Highly recommended.',
        rating: 5,
        location: 'Ahmedabad',
    },
    {
        id: 3,
        name: 'Sneha Gupta',
        comment: 'Authentic designs and fast delivery. Will shop again.',
        rating: 4,
        location: 'Delhi',
    },
];
