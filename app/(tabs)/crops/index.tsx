import { View, Text, FlatList, TouchableOpacity, RefreshControl, ImageBackground, Dimensions } from 'react-native';
import { Link, Stack, router } from 'expo-router';
import { useEffect, useState, useCallback } from 'react';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome } from '@expo/vector-icons';
import { cropsService } from '../../../services/crops';
import CropCard from '../../../components/CropCard';

const { width } = Dimensions.get('window');

export default function CropsScreen() {
    const [crops, setCrops] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    const fetchCrops = async () => {
        try {
            setLoading(true);
            const data = await cropsService.getAll();
            setCrops(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCrops();
    }, []);

    return (
        <View className="flex-1 bg-slate-950">
            <Stack.Screen options={{
                headerShown: false,
                headerTransparent: true,
                headerTintColor: 'white',
                headerTitle: '',
                headerBackTitleVisible: false
            }} />
            <StatusBar style="light" />

            {/* BACKGROUND IMAGE & GRADIENT */}
            <ImageBackground
                source={{ uri: 'https://images.unsplash.com/photo-1625246333195-58197bd47f26?q=80&w=2672&auto=format&fit=crop' }} // Lush green crops
                className="absolute inset-0 w-full h-full"
                resizeMode="cover"
            >
                <LinearGradient
                    colors={['rgba(0,0,0,0.7)', 'rgba(0,0,0,0.95)']}
                    style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }}
                />
            </ImageBackground>

            <View className="flex-1 pt-24 px-4">
                {/* HEADER */}
                <View className="mb-6 px-2">
                    <View className="flex-row items-center justify-between">
                        <View>
                            <View className="flex-row items-center space-x-2 mb-2 bg-green-500/20 self-start px-3 py-1 rounded-full border border-green-500/30">
                                <FontAwesome name="leaf" size={12} color="#4ade80" />
                                <Text className="text-green-300 text-xs font-bold tracking-wider uppercase ml-2">Farm Overview</Text>
                            </View>
                            <Text className="text-4xl text-white font-light">
                                My <Text className="font-bold text-green-400">Crops</Text>
                            </Text>
                        </View>

                        <TouchableOpacity
                            onPress={() => router.push('/(tabs)/crops/add')}
                            className="bg-green-500 p-3 rounded-full shadow-lg shadow-green-500/30 active:scale-95 transition-transform"
                        >
                            <FontAwesome name="plus" size={20} color="white" />
                        </TouchableOpacity>
                    </View>
                    <Text className="text-gray-400 mt-2 text-sm bg-black/20 p-2 rounded-lg self-start overflow-hidden backdrop-blur-sm">
                        Track planting schedules, growth stages, and harvests.
                    </Text>
                </View>

                {/* CONTENT */}
                {crops.length === 0 && !loading ? (
                    <View className="flex-1 justify-center items-center pb-20">
                        <View className="w-24 h-24 bg-black/40 rounded-full items-center justify-center mb-6 border border-white/10 backdrop-blur-md relative">
                            <View className="absolute inset-0 bg-green-500/10 rounded-full blur-xl" />
                            <FontAwesome name="pagelines" size={40} color="#4ade80" />
                        </View>
                        <Text className="text-white text-2xl font-bold mb-2 text-center">No crops planted yet</Text>
                        <Text className="text-gray-400 text-center mb-8 max-w-xs leading-6">
                            Start your season by adding your first crop. Track growth from seed to sale.
                        </Text>

                        <TouchableOpacity
                            onPress={() => router.push('/(tabs)/crops/add')}
                            className="bg-green-500 px-8 py-4 rounded-full shadow-2xl shadow-green-900/50 active:scale-95 transition-transform border border-green-400"
                        >
                            <Text className="text-white font-bold tracking-widest text-sm uppercase">Plant First Crop</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <FlatList
                        data={crops}
                        keyExtractor={(item) => item._id}
                        renderItem={({ item }) => (
                            <View className="mb-4">
                                <CropCard crop={item} />
                            </View>
                        )}
                        contentContainerStyle={{ paddingBottom: 100 }}
                        showsVerticalScrollIndicator={false}
                        refreshControl={<RefreshControl refreshing={loading} onRefresh={fetchCrops} tintColor="#4ade80" />}
                    />
                )}
            </View>
        </View>
    );
}
