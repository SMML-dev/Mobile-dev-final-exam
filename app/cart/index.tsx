
import { View, Text, ScrollView, Image, TouchableOpacity, Alert } from 'react-native';
import { Stack, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { FontAwesome } from '@expo/vector-icons';
import { useCart } from '../../context/CartContext';

export default function CartScreen() {
    const { items, removeFromCart, clearCart, cartTotal } = useCart();

    const handleCheckout = () => {
        Alert.alert(
            "Order Placed!",
            "Thank you for your purchase. Your items will be delivered shortly.",
            [
                {
                    text: "OK", onPress: () => {
                        clearCart();
                        router.back();
                    }
                }
            ]
        );
    };

    if (items.length === 0) {
        return (
            <View className="flex-1 bg-black items-center justify-center p-6">
                <Stack.Screen options={{ headerShown: false }} />
                <View className="bg-white/5 p-8 rounded-full mb-6">
                    <FontAwesome name="shopping-cart" size={48} color="#4b5563" />
                </View>
                <Text className="text-white text-xl font-bold mb-2">Your Cart is Empty</Text>
                <Text className="text-gray-400 text-center mb-8">Start adding seeds, tools, and fertilizers to grow your farm.</Text>
                <TouchableOpacity
                    onPress={() => router.back()}
                    className="bg-lime-500 px-8 py-3 rounded-full"
                >
                    <Text className="text-slate-900 font-bold">Start Shopping</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View className="flex-1 bg-black">
            <Stack.Screen options={{ headerShown: false }} />
            <StatusBar style="light" />

            {/* HEADER */}
            <View className="px-6 pt-16 pb-6 bg-black z-10 border-b border-white/10 flex-row items-center justify-between">
                <TouchableOpacity onPress={() => router.back()} className="bg-white/10 p-2 rounded-full">
                    <FontAwesome name="arrow-left" size={20} color="white" />
                </TouchableOpacity>
                <Text className="text-white text-xl font-bold">My Cart ({items.length})</Text>
                <TouchableOpacity onPress={clearCart}>
                    <Text className="text-red-400 text-sm font-bold">Clear</Text>
                </TouchableOpacity>
            </View>

            <ScrollView className="flex-1 px-6 pt-6" showsVerticalScrollIndicator={false}>
                {items.map((item) => (
                    <View key={item.id} className="flex-row bg-white/5 rounded-2xl p-3 mb-4 border border-white/10">
                        <Image
                            source={{ uri: item.image }}
                            className="w-20 h-20 rounded-xl bg-gray-800"
                            resizeMode="cover"
                        />
                        <View className="flex-1 ml-4 justify-between py-1">
                            <View>
                                <Text className="text-white font-bold text-base" numberOfLines={1}>{item.name}</Text>
                                <Text className="text-gray-400 text-xs">{item.vendor} • {item.price}</Text>
                            </View>
                            <View className="flex-row items-center justify-between mt-2">
                                <View className="bg-white/10 px-3 py-1 rounded-full">
                                    <Text className="text-white text-xs font-bold">Qty: {item.quantity}</Text>
                                </View>
                                <TouchableOpacity
                                    onPress={() => removeFromCart(item.id)}
                                    className="p-2"
                                >
                                    <FontAwesome name="trash" size={16} color="#ef4444" />
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                ))}
            </ScrollView>

            {/* CHECKOUT SECTION */}
            <View className="p-6 bg-slate-900 border-t border-white/10">
                <View className="flex-row justify-between mb-2">
                    <Text className="text-gray-400">Subtotal</Text>
                    <Text className="text-white font-medium">{cartTotal.toLocaleString()} FCFA</Text>
                </View>
                <View className="flex-row justify-between mb-6">
                    <Text className="text-gray-400">Delivery</Text>
                    <Text className="text-lime-400 font-medium">Free</Text>
                </View>
                <View className="w-full h-[1px] bg-white/10 mb-6" />
                <View className="flex-row justify-between mb-6">
                    <Text className="text-white text-xl font-bold">Total</Text>
                    <Text className="text-white text-2xl font-bold">{cartTotal.toLocaleString()} FCFA</Text>
                </View>

                <TouchableOpacity
                    onPress={handleCheckout}
                    className="w-full bg-lime-500 py-4 rounded-xl items-center active:bg-lime-600"
                >
                    <Text className="text-slate-900 font-bold text-lg">Checkout Now</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}
