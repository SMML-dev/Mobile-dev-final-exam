import { View, Text, ScrollView, TouchableOpacity, Image, Dimensions } from 'react-native';
import { Stack, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { FontAwesome } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

const TRENDING_PRODUCTS = [
    { id: 6, name: "Solar Water Pump", category: "Machinery", price: "150,000", image: "https://images.unsplash.com/photo-1549725807-c4a00481269e?q=80&w=500&auto=format&fit=crop", rating: 4.9, reviews: 124, badge: 'Best Seller' },
    { id: 2, name: "Organic NPK Fertilizer", category: "Fertilizer", price: "28,000", image: "https://images.unsplash.com/photo-1628157588553-5eeea00af15c?q=80&w=500&auto=format&fit=crop", rating: 4.8, reviews: 89, badge: 'Hot' },
    { id: 3, name: "Drip Irrigation Kit", category: "Tools", price: "45,000", image: "https://images.unsplash.com/photo-1563514227149-56c983607521?q=80&w=500&auto=format&fit=crop", rating: 4.7, reviews: 56, badge: 'Trending' },
    { id: 4, name: "Groundnut Seeds", category: "Seeds", price: "12,000", image: "https://images.unsplash.com/photo-1623854974917-a065db729864?q=80&w=1000&auto=format&fit=crop", rating: 4.9, reviews: 201, badge: 'Top Rated' },
];

const NEW_ARRIVALS = [
    { id: 5, name: "Heavy Duty Shovel", category: "Tools", price: "8,500", image: "https://images.unsplash.com/photo-1582297891395-e291244439c3?q=80&w=1000&auto=format&fit=crop", rating: 4.6 },
    { id: 1, name: "Certified Millet Seeds", category: "Seeds", price: "2,500", image: "https://images.unsplash.com/photo-1541447271487-09612b3f49f7?q=80&w=1000&auto=format&fit=crop", rating: 4.8 },
];

export default function TrendingScreen() {
    return (
        <View className="flex-1 bg-slate-950">
            <Stack.Screen options={{ headerShown: false }} />
            <StatusBar style="light" />

            {/* HEADER */}
            <View className="pt-16 pb-6 px-6 bg-slate-950 border-b border-white/5">
                <View className="flex-row items-center justify-between mb-4">
                    <TouchableOpacity onPress={() => router.back()} className="bg-white/10 p-3 rounded-full border border-white/20">
                        <FontAwesome name="arrow-left" size={20} color="white" />
                    </TouchableOpacity>
                    <TouchableOpacity className="bg-white/10 p-3 rounded-full border border-white/20">
                        <FontAwesome name="search" size={20} color="white" />
                    </TouchableOpacity>
                </View>
                <Text className="text-4xl text-white font-light">Trending <Text className="font-bold text-amber-400">Products</Text></Text>
                <Text className="text-gray-400 mt-2">See what other farmers are buying right now.</Text>
            </View>

            <ScrollView className="flex-1 px-6 pt-6" showsVerticalScrollIndicator={false}>

                {/* HERO BANNER */}
                <View className="h-56 rounded-3xl overflow-hidden mb-8 relative">
                    <Image
                        source={{ uri: 'https://images.unsplash.com/photo-1625246333195-f81961852854?q=80&w=1000&auto=format&fit=crop' }}
                        className="w-full h-full"
                        resizeMode="cover"
                    />
                    <LinearGradient
                        colors={['transparent', 'rgba(0,0,0,0.9)']}
                        className="absolute inset-0 justify-end p-6"
                    >
                        <View className="bg-red-500 self-start px-3 py-1 rounded-full mb-2">
                            <Text className="text-white font-bold text-xs uppercase">Hot Deal</Text>
                        </View>
                        <Text className="text-white text-2xl font-bold">Upgrade Your Farm</Text>
                        <Text className="text-gray-300">Get the latest machinery with 0% financing.</Text>
                    </LinearGradient>
                </View>

                {/* TRENDING GRID */}
                <Text className="text-white text-xl font-bold mb-4">Best Sellers</Text>
                <View className="flex-row flex-wrap justify-between gap-y-6 mb-8">
                    {TRENDING_PRODUCTS.map((product) => (
                        <TrendingCard key={product.id} product={product} />
                    ))}
                </View>

                {/* NEW ARRIVALS */}
                <Text className="text-white text-xl font-bold mb-4">New Arrivals</Text>
                <View className="flex-row flex-wrap justify-between gap-y-6 mb-24">
                    {NEW_ARRIVALS.map((product) => (
                        <TrendingCard key={product.id} product={product} />
                    ))}
                </View>

            </ScrollView>
        </View>
    );
}

function TrendingCard({ product }: { product: any }) {
    const cardWidth = (width - 48 - 14) / 2;
    return (
        <TouchableOpacity
            style={{ width: cardWidth }}
            className="bg-black/40 border border-white/10 rounded-2xl overflow-hidden"
            onPress={() => router.push(`/product/${product.id}`)} // Mock link
        >
            <View className="h-40 w-full relative">
                <Image source={{ uri: product.image }} className="w-full h-full" resizeMode="cover" />
                {product.badge && (
                    <View className="absolute top-2 left-2 bg-amber-500 px-2 py-1 rounded-md shadow-lg">
                        <Text className="text-black text-[10px] font-bold uppercase">{product.badge}</Text>
                    </View>
                )}
                <View className="absolute bottom-2 right-2 bg-black/60 px-2 py-1 rounded-lg backdrop-blur-md flex-row items-center space-x-1">
                    <FontAwesome name="star" size={10} color="#fbbf24" />
                    <Text className="text-white text-xs font-bold">{product.rating}</Text>
                </View>
            </View>
            <View className="p-3">
                <Text className="text-gray-400 text-[10px] uppercase font-bold mb-1">{product.category}</Text>
                <Text className="text-white font-bold text-sm mb-1 leading-4" numberOfLines={2}>{product.name}</Text>
                <Text className="text-lime-400 font-bold text-base">{product.price}F</Text>
            </View>
        </TouchableOpacity>
    )
}
