export const PRODUCTS = [
    {
        id: 1,
        name: "Certified Millet Seeds",
        price: "2,500 FCFA",
        unit: "per kg",
        vendor: "AgroSenegal",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1541447271487-09612b3f49f7?q=80&w=1000&auto=format&fit=crop",
        category: "seeds",
        description: "High-quality certified millet seeds suitable for the Sahel region. Drought-resistant and high yield potential. Treated for protection against early-stage pests.",
        whatsapp: "221776384210",
        marketLink: "https://www.expat-dakar.com/agriculture"
    },
    {
        id: 2,
        name: "Organic NPK Fertilizer",
        price: "15,000 FCFA",
        unit: "50kg bag",
        vendor: "GreenGrowth",
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1628186749962-d3b24f4bd9cb?q=80&w=1000&auto=format&fit=crop",
        category: "fertilizer",
        description: "Balanced organic fertilizer enriched with nitrogen, phosphorus, and potassium. Improves soil structure and water retention. Safe for all vegetable crops.",
        whatsapp: "221775551234",
        marketLink: "https://www.jumia.sn/jardin-plein-air/"
    },
    {
        id: 3,
        name: "Drip Irrigation Kit",
        price: "45,000 FCFA",
        unit: "per set",
        vendor: "WaterWise",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1563514227149-56c983607521?q=80&w=1000&auto=format&fit=crop",
        category: "tools",
        description: "Complete drip irrigation kit for 500sqm. Includes main line, drip tapes, connectors, and filter. Saves up to 70% water compared to furrow irrigation.",
        whatsapp: "221778889900",
        marketLink: "https://www.expat-dakar.com/agriculture"
    },
    {
        id: 4,
        name: "Groundnut Seeds (Arachide)",
        price: "3,000 FCFA",
        unit: "per kg",
        vendor: "Local Co-op",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1623854974917-a065db729864?q=80&w=1000&auto=format&fit=crop",
        category: "seeds",
        description: "Selected groundnut seeds (variety 55-437) adapted to sandy soils. Short cycle (90 days). Excellent oil content and resistance to rosette disease.",
        whatsapp: "221773334455",
        marketLink: "https://www.expat-dakar.com/agriculture"
    },
    {
        id: 5,
        name: "Heavy Duty Shovel",
        price: "8,500 FCFA",
        unit: "each",
        vendor: "FarmTools SA",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1582297891395-e291244439c3?q=80&w=1000&auto=format&fit=crop",
        category: "tools",
        description: "Forged steel shovel with treated hardwood handle. Designed for heavy digging and soil moving. Durable and rust-resistant coating.",
        whatsapp: "221762221100",
        marketLink: "https://www.jumia.sn/bricolage-outillage-main/"
    },
    {
        id: 6,
        name: "Solar Water Pump",
        price: "125,000 FCFA",
        unit: "Kit",
        vendor: "SunPower",
        rating: 5.0,
        image: "https://images.unsplash.com/photo-1508933357597-28d84459f196?q=80&w=1000&auto=format&fit=crop",
        category: "machinery",
        description: "Submersible solar pump capable of 3000L/hour. Includes 2x 150W solar panels and controller. Ideal for shallow wells and river pumping.",
        whatsapp: "221771239876",
        marketLink: "https://www.expat-dakar.com/equipements-industriels"
    }
];

export const marketplaceService = {
    getAll: () => PRODUCTS,
    getById: (id: number | string) => PRODUCTS.find(p => p.id == id),
};
