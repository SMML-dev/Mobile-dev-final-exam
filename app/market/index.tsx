import { View, Text, ScrollView, TouchableOpacity, ImageBackground } from 'react-native';
import { Stack, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { FontAwesome } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

import { useState, useEffect } from 'react';
import { marketService, Market, MarketPrice } from '../../services/market';

export default function MarketScreen() {
    const [markets, setMarkets] = useState<Market[]>([]);
    const [selectedMarketId, setSelectedMarketId] = useState<string | null>(null);

    useEffect(() => {
        loadMarkets();
    }, []);

    const loadMarkets = async () => {
        const data = await marketService.getMarkets();
        setMarkets(data);
        if (data.length > 0) {
            setSelectedMarketId(data[0].id);
        }
    };

    const selectedMarket = markets.find(m => m.id === selectedMarketId) || markets[0];
    const prices = selectedMarket?.prices || [];

    return (
        <View className="flex-1 bg-slate-950">
            <Stack.Screen options={{ headerShown: false }} />
            <StatusBar style="light" />

            {/* BACKGROUND */}
            <ImageBackground
                source={{ uri: selectedMarket?.image || 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?q=80&w=2670&auto=format&fit=crop' }}
                className="absolute inset-0 w-full h-full"
                resizeMode="cover"
            >
                <LinearGradient
                    colors={['rgba(0,0,0,0.6)', 'rgba(0,0,0,0.95)']}
                    style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }}
                />
            </ImageBackground>

            <View className="pt-16 pb-6 px-6">
                <TouchableOpacity onPress={() => router.back()} className="bg-white/10 p-3 rounded-full self-start mb-4 border border-white/20">
                    <FontAwesome name="arrow-left" size={20} color="white" />
                </TouchableOpacity>

                <View className="flex-row items-center space-x-2 mb-2 bg-lime-500/20 self-start px-3 py-1 rounded-full border border-lime-500/30">
                    <FontAwesome name="line-chart" size={12} color="#a3e635" />
                    <Text className="text-lime-300 text-xs font-bold tracking-wider uppercase ml-2">Live Data</Text>
                </View>
                <Text className="text-4xl text-white font-light">
                    {selectedMarket?.name.split(' ')[0] || 'Market'} <Text className="font-bold text-lime-400">Prices</Text>
                </Text>
                <Text className="text-gray-400 mt-2">{selectedMarket?.region || 'Senegal'} • {selectedMarket?.description || 'Loading markets...'}</Text>
            </View>

            {/* MARKET SELECTOR */}
            <View className="px-6 mb-2">
                <ScrollView horizontal showsHorizontalScrollIndicator={false} className="pb-4">
                    {markets.map((market) => {
                        const isSelected = market.id === selectedMarketId;
                        return (
                            <TouchableOpacity
                                key={market.id}
                                onPress={() => setSelectedMarketId(market.id)}
                                className={`mr-3 px-4 py-2 rounded-full border ${isSelected ? 'bg-lime-500 border-lime-500' : 'bg-white/10 border-white/10'}`}
                            >
                                <Text className={`text-xs font-bold ${isSelected ? 'text-black' : 'text-gray-300'}`}>
                                    {market.name}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>
            </View>

            <ScrollView className="flex-1 px-6 pb-20" showsVerticalScrollIndicator={false}>

                <View className="space-y-3 mb-20">
                    <Text className="text-lime-400 font-bold text-sm uppercase tracking-wider mb-2">Today's Rates ({selectedMarket?.name})</Text>
                    {prices.map((item) => (
                        <View key={item.id} className="bg-black/40 border border-white/10 p-4 rounded-xl flex-row justify-between items-center backdrop-blur-md">
                            <View>
                                <Text className="text-gray-400 text-[10px] font-bold uppercase tracking-wider mb-1">{item.category}</Text>
                                <Text className="text-white text-lg font-bold">{item.name}</Text>
                                <Text className="text-gray-500 text-sm">{item.unit}</Text>
                            </View>
                            <View className="items-end">
                                <Text className="text-white text-xl font-bold">{item.price} <Text className="text-sm font-normal text-gray-400">FCFA</Text></Text>
                                <View className={`flex-row items-center space-x-1 ${item.trend === 'up' ? 'bg-green-500/10' : item.trend === 'down' ? 'bg-red-500/10' : 'bg-gray-500/10'} px-2 py-1 rounded-lg mt-1`}>
                                    <FontAwesome
                                        name={item.trend === 'up' ? 'arrow-up' : item.trend === 'down' ? 'arrow-down' : 'minus'}
                                        size={10}
                                        color={item.trend === 'up' ? '#4ade80' : item.trend === 'down' ? '#f87171' : '#9ca3af'}
                                    />
                                    <Text className={`${item.trend === 'up' ? 'text-green-400' : item.trend === 'down' ? 'text-red-400' : 'text-gray-400'} text-xs font-bold`}>
                                        {item.percent}%
                                    </Text>
                                </View>
                            </View>
                        </View>
                    ))}
                </View>
            </ScrollView>
        </View>
    );
}
