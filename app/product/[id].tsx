import { View, Text, ScrollView, Image, TouchableOpacity, Dimensions, ImageBackground, Alert, Linking } from 'react-native';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome } from '@expo/vector-icons';
import { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { marketplaceService } from '../../services/marketplace';

const { width } = Dimensions.get('window');

export default function ProductDetailScreen() {
    const { id } = useLocalSearchParams();
    const product = marketplaceService.getById(id as string);
    const [quantity, setQuantity] = useState(1);
    const { addToCart } = useCart();

    if (!product) {
        return (
            <View className="flex-1 bg-black items-center justify-center">
                <Stack.Screen options={{ headerShown: false }} />
                <Text className="text-white">Product not found</Text>
                <TouchableOpacity onPress={() => router.back()} className="mt-4">
                    <Text className="text-lime-500 font-bold">Go Back</Text>
                </TouchableOpacity>
            </View>
        )
    }

    const handleAddToCart = () => {
        addToCart({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            vendor: product.vendor,
            quantity: quantity
        });

        Alert.alert(
            "Success",
            `Added ${quantity} x ${product.name} to your cart.`,
            [
                { text: "Continue Shopping", onPress: () => router.back() },
                { text: "View Cart", onPress: () => router.push('/cart') }
            ]
        );
    };

    return (
        <View className="flex-1 bg-slate-950">
            <Stack.Screen options={{ headerShown: false }} />
            <StatusBar style="light" />

            {/* Back Button Overlay */}
            <TouchableOpacity
                onPress={() => router.back()}
                className="absolute top-12 left-6 z-50 bg-black/40 p-3 rounded-full backdrop-blur-md"
            >
                <FontAwesome name="arrow-left" size={20} color="white" />
            </TouchableOpacity>

            <ScrollView className="flex-1" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 180 }}>
                {/* HERO IMAGE */}
                <View className="h-[400px] relative">
                    <Image
                        source={{ uri: product.image }}
                        className="w-full h-full"
                        resizeMode="cover"
                    />
                    <LinearGradient
                        colors={['transparent', 'rgba(2, 6, 23, 1)']}
                        className="absolute inset-0"
                        locations={[0.6, 1]}
                    />
                </View>

                {/* CONTENT */}
                <View className="px-6 -mt-20">
                    <View className="flex-row justify-between items-start mb-4">
                        <View className="bg-lime-500/20 px-3 py-1 rounded-full border border-lime-500/30 backdrop-blur-md">
                            <Text className="text-lime-400 text-xs font-bold uppercase tracking-wider">{product.category}</Text>
                        </View>
                        <View className="flex-row items-center bg-black/40 px-3 py-1 rounded-full">
                            <FontAwesome name="star" size={12} color="#fbbf24" style={{ marginRight: 4 }} />
                            <Text className="text-white font-bold text-sm bg-transparent">{product.rating}</Text>
                        </View>
                    </View>

                    <Text className="text-white text-3xl font-bold leading-tight mb-2">{product.name}</Text>
                    <Text className="text-gray-400 text-sm mb-6 font-medium">Sold by {product.vendor}</Text>

                    {/* Price and Unit */}
                    <View className="flex-row items-center space-x-2 mb-8 bg-white/5 self-start p-4 rounded-2xl border border-white/10">
                        <Text className="text-lime-400 text-2xl font-bold">{product.price}</Text>
                        <Text className="text-gray-500 text-sm font-medium">/ {product.unit}</Text>
                    </View>

                    {/* Description */}
                    <Text className="text-white text-lg font-bold mb-3">Description</Text>
                    <Text className="text-gray-300 leading-7 text-base mb-8">{product.description}</Text>

                    {/* Quantity Selector */}
                    <View className="flex-row items-center justify-between mb-32 bg-white/5 p-4 rounded-2xl border border-white/10">
                        <Text className="text-white font-bold">Quantity</Text>
                        <View className="flex-row items-center space-x-6">
                            <TouchableOpacity
                                onPress={() => quantity > 1 && setQuantity(q => q - 1)}
                                className="w-10 h-10 rounded-full bg-white/10 items-center justify-center active:bg-white/20"
                            >
                                <FontAwesome name="minus" size={14} color="white" />
                            </TouchableOpacity>
                            <Text className="text-white text-xl font-bold w-4 text-center">{quantity}</Text>
                            <TouchableOpacity
                                onPress={() => setQuantity(q => q + 1)}
                                className="w-10 h-10 rounded-full bg-lime-500 items-center justify-center active:bg-lime-600"
                            >
                                <FontAwesome name="plus" size={14} color="slate-900" />
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </ScrollView>

            {/* Sticky Bottom Button */}
            <View className="absolute bottom-0 w-full p-6 pb-8 bg-slate-950/90 backdrop-blur-xl border-t border-white/10 flex-col gap-3">
                <View className="flex-row gap-4">
                    <TouchableOpacity
                        onPress={() => {
                            const phone = (product as any).whatsapp || '221770000000';
                            Linking.openURL(`https://wa.me/${phone}?text=Hello, I am interested in ${product.name}`);
                        }}
                        className="flex-1 bg-green-600 py-4 rounded-2xl flex-row items-center justify-center space-x-2 shadow-lg shadow-green-600/20 active:scale-[0.98] transition-all"
                    >
                        <FontAwesome name="whatsapp" size={24} color="white" />
                        <Text className="text-white font-bold text-lg">Order</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                        onPress={handleAddToCart}
                        className="flex-1 bg-lime-500 py-4 rounded-2xl shadow-lg shadow-lime-500/20 active:scale-[0.98] transition-all flex-row items-center justify-center space-x-2"
                    >
                        <FontAwesome name="shopping-cart" size={18} color="#0f172a" />
                        <Text className="text-slate-950 font-bold text-lg">Add Cart</Text>
                    </TouchableOpacity>
                </View>

                {(product as any).marketLink && (
                    <TouchableOpacity
                        onPress={() => Linking.openURL((product as any).marketLink)}
                        className="w-full bg-white/5 py-3 rounded-xl border border-white/10 flex-row items-center justify-center space-x-2 active:bg-white/10"
                    >
                        <FontAwesome name="external-link" size={14} color="#9ca3af" />
                        <Text className="text-gray-400 font-bold text-sm">Compare on Expat-Dakar / Jumia</Text>
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
}
