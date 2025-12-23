import api from './api';

export interface MarketPrice {
    id: number;
    name: string;
    price: string;
    unit: string;
    trend: 'up' | 'down' | 'stable';
    percent: string;
    category: string;
}

export interface Market {
    id: string;
    name: string;
    region: string;
    description: string;
    image: string;
    prices: MarketPrice[];
}

const FALLBACK_MARKETS: Market[] = [
    {
        id: "mboro",
        name: "Mboro Market",
        region: "Niayes Zone",
        description: "Primary vegetable production hub.",
        image: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?q=80&w=2670&auto=format&fit=crop",
        prices: [
            { id: 1, name: "Onion (Violet de Galmi)", price: "6,500", unit: "Sac 25kg", trend: "up", percent: "5.2", category: "Vegetables" },
            { id: 2, name: "Potato (Local)", price: "7,000", unit: "Sac 25kg", trend: "up", percent: "3.8", category: "Vegetables" },
            { id: 3, name: "Cassava (Sweet)", price: "4,500", unit: "Sac 50kg", trend: "stable", percent: "0.0", category: "Tubers" },
            { id: 4, name: "Cherry Tomato", price: "2,500", unit: "Caisse 10kg", trend: "down", percent: "2.5", category: "Vegetables" },
            { id: 5, name: "Green Beans", price: "12,000", unit: "Sac 40kg", trend: "up", percent: "8.0", category: "Legumes" },
            { id: 6, name: "Cabbage", price: "3,000", unit: "Sac 50kg", trend: "down", percent: "4.1", category: "Vegetables" },
            { id: 7, name: "Carrot", price: "5,500", unit: "Sac 25kg", trend: "stable", percent: "0.5", category: "Vegetables" },
            { id: 8, name: "Millet (Souna)", price: "16,000", unit: "Sac 100kg", trend: "up", percent: "1.2", category: "Cereals" },
            { id: 9, name: "Fertilizer (NPK)", price: "28,500", unit: "Sac 50kg", trend: "up", percent: "2.1", category: "Inputs" }
        ]
    },
    {
        id: "castors",
        name: "Castors Market",
        region: "Dakar",
        description: "Major urban distribution center.",
        image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1000&auto=format&fit=crop",
        prices: [
            { id: 1, name: "Onion (Violet de Galmi)", price: "8,500", unit: "Sac 25kg", trend: "up", percent: "1.5", category: "Vegetables" },
            { id: 2, name: "Potato (Local)", price: "9,000", unit: "Sac 25kg", trend: "stable", percent: "0.0", category: "Vegetables" },
            { id: 3, name: "Cassava (Sweet)", price: "6,000", unit: "Sac 50kg", trend: "up", percent: "2.5", category: "Tubers" },
            { id: 4, name: "Cherry Tomato", price: "3,500", unit: "Caisse 10kg", trend: "up", percent: "5.0", category: "Vegetables" },
            { id: 5, name: "Green Beans", price: "15,000", unit: "Sac 40kg", trend: "down", percent: "1.0", category: "Legumes" },
            { id: 6, name: "Cabbage", price: "4,500", unit: "Sac 50kg", trend: "up", percent: "3.2", category: "Vegetables" },
            { id: 7, name: "Carrot", price: "7,000", unit: "Sac 25kg", trend: "up", percent: "1.8", category: "Vegetables" },
            { id: 8, name: "Millet (Souna)", price: "18,000", unit: "Sac 100kg", trend: "stable", percent: "0.0", category: "Cereals" },
            { id: 9, name: "Fertilizer (NPK)", price: "29,000", unit: "Sac 50kg", trend: "stable", percent: "0.0", category: "Inputs" }
        ]
    },
    {
        id: "tilene",
        name: "Marché Tilène",
        region: "Dakar (Medina)",
        description: "Famous for spices, fish, and fresh produce.",
        image: "https://images.unsplash.com/photo-1533900298318-6b8da08a523e?q=80&w=1000&auto=format&fit=crop",
        prices: [
            { id: 1, name: "Onion (Violet de Galmi)", price: "8,200", unit: "Sac 25kg", trend: "down", percent: "1.2", category: "Vegetables" },
            { id: 2, name: "Potato (Local)", price: "8,800", unit: "Sac 25kg", trend: "stable", percent: "0.0", category: "Vegetables" },
            { id: 3, name: "Cassava (Sweet)", price: "5,800", unit: "Sac 50kg", trend: "up", percent: "1.5", category: "Tubers" },
            { id: 4, name: "Red Chili (Piment)", price: "3,000", unit: "Kg", trend: "up", percent: "4.5", category: "Spices" },
            { id: 5, name: "Fish (Thiof)", price: "4,500", unit: "Kg", trend: "up", percent: "2.0", category: "Fish" },
            { id: 6, name: "Cabbage", price: "4,200", unit: "Sac 50kg", trend: "down", percent: "1.0", category: "Vegetables" },
            { id: 7, name: "Carrot", price: "6,800", unit: "Sac 25kg", trend: "stable", percent: "0.5", category: "Vegetables" },
            { id: 8, name: "Millet (Souna)", price: "17,500", unit: "Sac 100kg", trend: "stable", percent: "0.0", category: "Cereals" },
            { id: 9, name: "Rice (Brisé)", price: "19,000", unit: "Sac 50kg", trend: "up", percent: "1.0", category: "Cereals" }
        ]
    },
    {
        id: "syndicat",
        name: "Marché Syndicat",
        region: "Pikine",
        description: "Huge wholesale market for vegetables.",
        image: "https://images.unsplash.com/photo-1595855725619-21cb8227b203?q=80&w=1000&auto=format&fit=crop",
        prices: [
            { id: 1, name: "Onion (Violet de Galmi)", price: "7,200", unit: "Sac 25kg", trend: "stable", percent: "0.0", category: "Vegetables" },
            { id: 2, name: "Potato (Local)", price: "7,800", unit: "Sac 25kg", trend: "down", percent: "1.5", category: "Vegetables" },
            { id: 3, name: "Cassava (Sweet)", price: "5,000", unit: "Sac 50kg", trend: "down", percent: "2.0", category: "Tubers" },
            { id: 4, name: "Tomato (Cooking)", price: "1,500", unit: "Caisse 10kg", trend: "down", percent: "5.0", category: "Vegetables" },
            { id: 5, name: "Green Beans", price: "13,000", unit: "Sac 40kg", trend: "up", percent: "2.0", category: "Legumes" },
            { id: 6, name: "Cabbage", price: "3,500", unit: "Sac 50kg", trend: "down", percent: "3.0", category: "Vegetables" },
            { id: 7, name: "Carrot", price: "6,000", unit: "Sac 25kg", trend: "stable", percent: "0.8", category: "Vegetables" },
            { id: 8, name: "Corn (Maize)", price: "14,000", unit: "Sac 100kg", trend: "up", percent: "1.5", category: "Cereals" },
            { id: 9, name: "Fertilizer (Urea)", price: "22,000", unit: "Sac 50kg", trend: "down", percent: "1.0", category: "Inputs" }
        ]
    },
    {
        id: "touba",
        name: "Ocass Market",
        region: "Touba",
        description: "Central commercial hub of the holy city.",
        image: "https://images.unsplash.com/photo-1542223189-67a03fa0f0bd?q=80&w=1000&auto=format&fit=crop",
        prices: [
            { id: 1, name: "Onion (Violet de Galmi)", price: "7,500", unit: "Sac 25kg", trend: "down", percent: "1.0", category: "Vegetables" },
            { id: 2, name: "Potato (Local)", price: "8,200", unit: "Sac 25kg", trend: "up", percent: "2.1", category: "Vegetables" },
            { id: 3, name: "Cassava (Sweet)", price: "5,000", unit: "Sac 50kg", trend: "stable", percent: "0.0", category: "Tubers" },
            { id: 4, name: "Cherry Tomato", price: "3,000", unit: "Caisse 10kg", trend: "up", percent: "1.5", category: "Vegetables" },
            { id: 5, name: "Coffee (Touba)", price: "1,800", unit: "Kg", trend: "stable", percent: "0.0", category: "Other" },
            { id: 6, name: "Cabbage", price: "3,800", unit: "Sac 50kg", trend: "up", percent: "2.5", category: "Vegetables" },
            { id: 7, name: "Carrot", price: "6,000", unit: "Sac 25kg", trend: "down", percent: "1.2", category: "Vegetables" },
            { id: 8, name: "Millet (Souna)", price: "16,500", unit: "Sac 100kg", trend: "down", percent: "0.5", category: "Cereals" },
            { id: 9, name: "Peanuts (Shelled)", price: "900", unit: "Kg", trend: "up", percent: "2.0", category: "Legumes" }
        ]
    },
    {
        id: "diaobe",
        name: "Diaobé Market",
        region: "Kolda",
        description: "Largest international weekly market.",
        image: "https://images.unsplash.com/photo-1605218427368-466d2746c109?q=80&w=1000&auto=format&fit=crop",
        prices: [
            { id: 1, name: "Onion (Violet de Galmi)", price: "9,000", unit: "Sac 25kg", trend: "up", percent: "6.0", category: "Vegetables" },
            { id: 2, name: "Potato (Local)", price: "9,500", unit: "Sac 25kg", trend: "up", percent: "4.5", category: "Vegetables" },
            { id: 3, name: "Cassava (Sweet)", price: "3,500", unit: "Sac 50kg", trend: "down", percent: "8.0", category: "Tubers" },
            { id: 4, name: "Palm Oil", price: "1,200", unit: "Liter", trend: "down", percent: "5.0", category: "Oils" },
            { id: 5, name: "Green Beans", price: "16,000", unit: "Sac 40kg", trend: "up", percent: "5.5", category: "Legumes" },
            { id: 6, name: "Cabbage", price: "5,000", unit: "Sac 50kg", trend: "up", percent: "2.0", category: "Vegetables" },
            { id: 7, name: "Carrot", price: "7,500", unit: "Sac 25kg", trend: "up", percent: "3.1", category: "Vegetables" },
            { id: 8, name: "Millet (Souna)", price: "15,000", unit: "Sac 100kg", trend: "down", percent: "2.5", category: "Cereals" },
            { id: 9, name: "Honey (Natural)", price: "2,500", unit: "Liter", trend: "stable", percent: "0.0", category: "Other" }
        ]
    },
    {
        id: "thies",
        name: "Grand Thies",
        region: "Thies",
        description: "Regional crossroads.",
        image: "https://images.unsplash.com/photo-1519999482648-25049ddd37b1?q=80&w=1000&auto=format&fit=crop",
        prices: [
            { id: 1, name: "Onion (Violet de Galmi)", price: "7,000", unit: "Sac 25kg", trend: "up", percent: "2.0", category: "Vegetables" },
            { id: 2, name: "Potato (Local)", price: "7,500", unit: "Sac 25kg", trend: "up", percent: "1.5", category: "Vegetables" },
            { id: 3, name: "Cassava (Sweet)", price: "4,800", unit: "Sac 50kg", trend: "stable", percent: "0.0", category: "Tubers" },
            { id: 4, name: "Mango (Kent)", price: "5,000", unit: "Caisse", trend: "down", percent: "12.0", category: "Fruits" },
            { id: 5, name: "Green Beans", price: "12,500", unit: "Sac 40kg", trend: "up", percent: "1.5", category: "Legumes" },
            { id: 6, name: "Cabbage", price: "3,500", unit: "Sac 50kg", trend: "down", percent: "2.5", category: "Vegetables" },
            { id: 7, name: "Carrot", price: "5,800", unit: "Sac 25kg", trend: "stable", percent: "0.2", category: "Vegetables" },
            { id: 8, name: "Millet (Souna)", price: "16,200", unit: "Sac 100kg", trend: "up", percent: "0.8", category: "Cereals" },
            { id: 9, name: "Fertilizer (NPK)", price: "28,200", unit: "Sac 50kg", trend: "stable", percent: "0.0", category: "Inputs" }
        ]
    },
    {
        id: "sor",
        name: "Marché Sor",
        region: "Saint-Louis",
        description: "Historic northern market.",
        image: "https://images.unsplash.com/photo-1569300892-06e927c39050?q=80&w=1000&auto=format&fit=crop",
        prices: [
            { id: 1, name: "Onion (Local)", price: "6,800", unit: "Sac 25kg", trend: "down", percent: "1.5", category: "Vegetables" },
            { id: 2, name: "Potato (Local)", price: "7,500", unit: "Sac 25kg", trend: "stable", percent: "0.0", category: "Vegetables" },
            { id: 3, name: "Rice (Valley)", price: "13,500", unit: "Sac 50kg", trend: "down", percent: "3.0", category: "Cereals" },
            { id: 4, name: "Fish (Capitaine)", price: "3,500", unit: "Kg", trend: "stable", percent: "0.0", category: "Fish" },
            { id: 5, name: "Tomato (Cerise)", price: "2,000", unit: "Caisse 10kg", trend: "up", percent: "1.0", category: "Vegetables" },
            { id: 6, name: "Cabbage", price: "3,200", unit: "Sac 50kg", trend: "stable", percent: "0.2", category: "Vegetables" },
            { id: 7, name: "Carrot", price: "6,000", unit: "Sac 25kg", trend: "up", percent: "1.0", category: "Vegetables" },
            { id: 8, name: "Millet", price: "16,500", unit: "Sac 100kg", trend: "stable", percent: "0.0", category: "Cereals" },
            { id: 9, name: "Sugar", price: "600", unit: "Kg", trend: "stable", percent: "0.0", category: "Other" }
        ]
    },
    {
        id: "boucotte",
        name: "Marché Boucotte",
        region: "Ziguinchor",
        description: "Southern hub for tropical produce.",
        image: "https://images.unsplash.com/photo-1574315042621-50e5653cc29b?q=80&w=1000&auto=format&fit=crop",
        prices: [
            { id: 1, name: "Onion (Import)", price: "9,500", unit: "Sac 25kg", trend: "up", percent: "3.0", category: "Vegetables" },
            { id: 2, name: "Potato (Import)", price: "10,000", unit: "Sac 25kg", trend: "up", percent: "2.5", category: "Vegetables" },
            { id: 3, name: "Madd (Fruit)", price: "500", unit: "Pot", trend: "down", percent: "10.0", category: "Fruits" },
            { id: 4, name: "Palm Oil", price: "1,000", unit: "Liter", trend: "down", percent: "5.0", category: "Oils" },
            { id: 5, name: "Honey (Casamance)", price: "2,000", unit: "Liter", trend: "stable", percent: "0.0", category: "Other" },
            { id: 6, name: "Mango", price: "3,000", unit: "Caisse", trend: "down", percent: "15.0", category: "Fruits" },
            { id: 7, name: "Rice (Local)", price: "14,000", unit: "Sac 50kg", trend: "stable", percent: "0.0", category: "Cereals" },
            { id: 8, name: "Fish (Dried)", price: "2,500", unit: "Kg", trend: "up", percent: "1.0", category: "Fish" },
            { id: 9, name: "Cashews", price: "4,000", unit: "Kg", trend: "up", percent: "5.0", category: "Nuts" }
        ]
    },
    {
        id: "kaolack",
        name: "Kaolack Central",
        region: "Kaolack",
        description: "The peanut basin's trading post.",
        image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1000&auto=format&fit=crop",
        prices: [
            { id: 1, name: "Peanuts (Arachide)", price: "300", unit: "Kg", trend: "down", percent: "2.0", category: "Legumes" },
            { id: 2, name: "Onion", price: "7,800", unit: "Sac 25kg", trend: "up", percent: "1.5", category: "Vegetables" },
            { id: 3, name: "Potato", price: "8,500", unit: "Sac 25kg", trend: "stable", percent: "0.0", category: "Vegetables" },
            { id: 4, name: "Salt", price: "1,500", unit: "Sac 50kg", trend: "stable", percent: "0.0", category: "Minerals" },
            { id: 5, name: "Millet", price: "15,500", unit: "Sac 100kg", trend: "down", percent: "1.0", category: "Cereals" },
            { id: 6, name: "Cabbage", price: "4,000", unit: "Sac 50kg", trend: "up", percent: "2.5", category: "Vegetables" },
            { id: 7, name: "Carrot", price: "6,500", unit: "Sac 25kg", trend: "up", percent: "1.0", category: "Vegetables" },
            { id: 8, name: "Watermelon", price: "1,000", unit: "Unit", trend: "down", percent: "5.0", category: "Fruits" },
            { id: 9, name: "Fertilizer (NPK)", price: "28,000", unit: "Sac 50kg", trend: "stable", percent: "0.0", category: "Inputs" }
        ]
    },
    {
        id: "tambacounda",
        name: "Tamba Central",
        region: "Tambacounda",
        description: "Eastern corridor market.",
        image: "https://images.unsplash.com/photo-1547471080-7528185270d4?q=80&w=1000&auto=format&fit=crop",
        prices: [
            { id: 1, name: "Cotton seed", price: "200", unit: "Kg", trend: "stable", percent: "0.0", category: "Inputs" },
            { id: 2, name: "Onion", price: "9,000", unit: "Sac 25kg", trend: "up", percent: "2.5", category: "Vegetables" },
            { id: 3, name: "Potato", price: "9,500", unit: "Sac 25kg", trend: "up", percent: "2.0", category: "Vegetables" },
            { id: 4, name: "Banana (Golo)", price: "500", unit: "Kg", trend: "down", percent: "5.0", category: "Fruits" },
            { id: 5, name: "Millet", price: "15,800", unit: "Sac 100kg", trend: "stable", percent: "0.0", category: "Cereals" },
            { id: 6, name: "Shea Butter", price: "1,500", unit: "Pot", trend: "stable", percent: "0.0", category: "Oils" },
            { id: 7, name: "Fonio", price: "1,200", unit: "Kg", trend: "up", percent: "1.5", category: "Cereals" },
            { id: 8, name: "Beef (Local)", price: "2,500", unit: "Kg", trend: "stable", percent: "0.0", category: "Meat" },
            { id: 9, name: "Fertilizer", price: "29,000", unit: "Sac 50kg", trend: "up", percent: "3.0", category: "Inputs" }
        ]
    },
    {
        id: "louga",
        name: "Louga Central",
        region: "Louga",
        description: "Ndiambour trading center.",
        image: "https://images.unsplash.com/photo-1596468138765-a864d4d12c96?q=80&w=1000&auto=format&fit=crop",
        prices: [
            { id: 1, name: "Beans (Niébé)", price: "400", unit: "Kg", trend: "down", percent: "3.0", category: "Legumes" },
            { id: 2, name: "Onion", price: "7,500", unit: "Sac 25kg", trend: "stable", percent: "0.0", category: "Vegetables" },
            { id: 3, name: "Potato", price: "8,000", unit: "Sac 25kg", trend: "up", percent: "1.0", category: "Vegetables" },
            { id: 4, name: "Millet", price: "16,000", unit: "Sac 100kg", trend: "stable", percent: "0.0", category: "Cereals" },
            { id: 5, name: "Curdled Milk", price: "800", unit: "Liter", trend: "stable", percent: "0.0", category: "Dairy" },
            { id: 6, name: "Cabbage", price: "3,700", unit: "Sac 50kg", trend: "down", percent: "1.5", category: "Vegetables" },
            { id: 7, name: "Carrot", price: "6,200", unit: "Sac 25kg", trend: "up", percent: "0.5", category: "Vegetables" },
            { id: 8, name: "Cassava", price: "5,000", unit: "Sac 50kg", trend: "stable", percent: "0.0", category: "Tubers" },
            { id: 9, name: "Small ruminants", price: "40,000", unit: "Head", trend: "up", percent: "5.0", category: "Livestock" }
        ]
    }
];

export const marketService = {
    getMarkets: async (): Promise<Market[]> => {
        try {
            const response = await api.get('/market');
            return response.data;
        } catch (error) {
            console.log('Error fetching markets, using fallback:', error);
            return FALLBACK_MARKETS;
        }
    },

    // Legacy support for dashboard (defaults to Mboro/First market)
    getPrices: async (): Promise<MarketPrice[]> => {
        try {
            // Try to fetch full market list
            const response = await api.get('/market');
            if (Array.isArray(response.data) && response.data.length > 0) {
                // Return prices of the first market (Mboro) by default
                return response.data[0].prices;
            }
            return FALLBACK_MARKETS[0].prices;
        } catch (error) {
            // Fallback to Mboro if offline
            return FALLBACK_MARKETS[0].prices;
        }
    }
};
