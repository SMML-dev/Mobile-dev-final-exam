import { View, Text, ScrollView, TouchableOpacity, Dimensions, ImageBackground, ActivityIndicator } from 'react-native';
import { Stack, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome } from '@expo/vector-icons';
import { useState, useEffect, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { cropsService } from '../../services/crops';
import { weatherService } from '../../services/weather';
import { financesService } from '../../services/finances';

const { width } = Dimensions.get('window');

export default function MonitoringScreen() {
    const [crops, setCrops] = useState<any[]>([]);
    const [weather, setWeather] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [selectedCrop, setSelectedCrop] = useState<any>(null);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        setLoading(true);
        try {
            const [cropsData, weatherData] = await Promise.all([
                cropsService.getAll(),
                weatherService.getCurrentWeather()
            ]);
            setCrops(cropsData);
            setWeather(weatherData);
        } catch (error) {
            console.error('Failed to load monitoring data:', error);
        } finally {
            setLoading(false);
        }
    };

    // Calculate crop health/progress based on days since planting
    const getCropHealth = (crop: any) => {
        if (!crop.plantingDate) return { status: 'Unknown', color: '#9ca3af', icon: 'question', progress: 0 };

        const plantedDate = new Date(crop.plantingDate);
        const daysPlanted = Math.floor((new Date().getTime() - plantedDate.getTime()) / (1000 * 60 * 60 * 24));

        // Typical crop cycle ~90-120 days. Normalize progress.
        const progress = Math.min(100, Math.max(0, Math.floor((daysPlanted / 90) * 100)));

        if (daysPlanted < 14) return { status: 'Seedling', color: '#84cc16', icon: 'leaf', progress };
        if (daysPlanted < 45) return { status: 'Vegetative', color: '#22c55e', icon: 'arrow-up', progress };
        if (daysPlanted < 75) return { status: 'Flowering', color: '#eab308', icon: 'sun-o', progress };
        if (daysPlanted < 100) return { status: 'Maturing', color: '#f97316', icon: 'clock-o', progress };
        return { status: 'Ready', color: '#06b6d4', icon: 'check-circle', progress: 100 };
    };

    // Derived Environmental Data
    const getEnvData = () => {
        if (!weather) return { soilMoisture: '--', sunlight: '--', temperature: '--', rainfall: '--' };

        const current = weather.current;
        const daily = weather.daily;

        // Sunlight Calculation (Sunset - Sunrise)
        let sunlightHours = 12; // Default
        if (daily?.sunrise?.[0] && daily?.sunset?.[0]) {
            const sunrise = new Date(daily.sunrise[0]).getTime();
            const sunset = new Date(daily.sunset[0]).getTime();
            sunlightHours = Math.round(((sunset - sunrise) / (1000 * 60 * 60)) * 10) / 10; // Round to 1 decimal
        }

        // Soil Moisture Simulation (Heuristic based on Rain & Humidity)
        // Base moisture from humidity, boosted by rain
        let moisture = Math.round(current.relative_humidity_2m * 0.7);
        if (current.rain > 0) moisture = Math.min(100, moisture + 20);
        else if (current.rain > 5) moisture = 95;

        return {
            soilMoisture: moisture,
            sunlight: sunlightHours,
            temperature: Math.round(current.temperature_2m),
            rainfall: current.rain // OpenMeteo 'rain' is mm
        };
    };

    const env = getEnvData();

    return (
        <View className="flex-1 bg-slate-950">
            <Stack.Screen options={{ headerShown: false, headerBackTitle: '' }} />
            <StatusBar style="light" />

            {/* BACKGROUND */}
            <ImageBackground
                source={{ uri: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?q=80&w=2592&auto=format&fit=crop' }}
                className="absolute inset-0 w-full h-full"
                resizeMode="cover"
            >
                <LinearGradient
                    colors={['rgba(0,0,0,0.7)', 'rgba(0,0,0,0.9)']}
                    style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }}
                />
            </ImageBackground>

            <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
                {/* HEADER */}
                <View className="pt-20 px-6 pb-10">
                    <View className="flex-row items-center space-x-5 mb-3 bg-cyan-500/20 self-start px-4 py-1.5 rounded-full border border-cyan-500/30">
                        <FontAwesome name="area-chart" size={12} color="#06b6d4" />
                        <Text className="text-cyan-300 text-xs font-bold tracking-wider uppercase">Live Monitoring</Text>
                    </View>
                    <Text className="text-4xl text-white font-light mb-3">
                        Farm <Text className="font-bold text-cyan-400">Dashboard</Text>
                    </Text>
                    <Text className="text-gray-400 text-sm">Crops, Environment & Finance Analytics</Text>
                </View>

                {/* ENVIRONMENTAL OVERVIEW */}
                <View className="px-6 mb-10">
                    <Text className="text-white text-lg font-bold mb-6">Environmental Conditions</Text>
                    <View className="flex-row flex-wrap gap-5">
                        <EnvCard icon="tint" label="Soil Moisture" value={`${env.soilMoisture}%`} color="#3b82f6" />
                        <EnvCard icon="sun-o" label="Sunlight" value={`${env.sunlight}h`} color="#f59e0b" />
                        <EnvCard icon="thermometer-half" label="Temperature" value={`${env.temperature}°C`} color="#ef4444" />
                        <EnvCard icon="cloud" label="Rainfall" value={`${env.rainfall}mm`} color="#06b6d4" />
                    </View>
                </View>

                {/* CROP HEALTH OVERVIEW */}
                <View className="px-6 mb-10">
                    <View className="flex-row justify-between items-center mb-6">
                        <Text className="text-white text-lg font-bold">Crop Health Status</Text>
                        <TouchableOpacity onPress={() => router.push('/monitoring/crops')}>
                            <Text className="text-cyan-400 text-sm font-bold">View All →</Text>
                        </TouchableOpacity>
                    </View>

                    {loading ? (
                        <View className="bg-white/5 border border-white/10 rounded-2xl p-8 items-center">
                            <Text className="text-gray-400">Loading crops...</Text>
                        </View>
                    ) : crops.length === 0 ? (
                        <View className="bg-white/5 border border-white/10 rounded-2xl p-8 items-center">
                            <FontAwesome name="leaf" size={40} color="#4b5563" />
                            <Text className="text-gray-400 mt-4 text-center">No crops planted yet</Text>
                            <TouchableOpacity
                                onPress={() => router.push('/(tabs)/crops/add')}
                                className="bg-cyan-500 px-6 py-3 rounded-full mt-4"
                            >
                                <Text className="text-white font-bold text-sm">Plant First Crop</Text>
                            </TouchableOpacity>
                        </View>
                    ) : (
                        <View className="space-y-6">
                            {crops.map((crop) => {
                                const health = getCropHealth(crop);
                                return (
                                    <CropHealthCard
                                        key={crop._id}
                                        crop={crop}
                                        health={health}
                                        onPress={() => setSelectedCrop(crop)}
                                    />
                                );
                            })}
                        </View>
                    )}
                </View>

                {/* FINANCIAL PERFORMANCE */}
                <View className="px-6 mb-10">
                    <Text className="text-white text-lg font-bold mb-6">Financial Performance</Text>
                    <FinancialCard />
                </View>

                {/* ALERTS & NOTIFICATIONS */}
                <View className="px-6 mb-32">
                    <Text className="text-white text-lg font-bold mb-6">Attention Required</Text>
                    <View className="bg-amber-500/10 border border-amber-500/30 rounded-2xl p-6">
                        <View className="flex-row items-start space-x-6">
                            <View className="bg-amber-500/20 p-3 rounded-full">
                                <FontAwesome name="exclamation-triangle" size={18} color="#f59e0b" />
                            </View>
                            <View className="flex-1">
                                <Text className="text-white font-bold mb-2 text-base">Irrigation Recommended</Text>
                                <Text className="text-gray-300 text-sm leading-6">
                                    Soil moisture dropping below optimal levels. Consider watering your Millet field today.
                                </Text>
                            </View>
                        </View>
                    </View>
                </View>
            </ScrollView>
        </View>
    );
}

// Environmental Card Component
function EnvCard({ icon, label, value, color }: { icon: any, label: string, value: string, color: string }) {
    const cardWidth = (width - 60) / 2;
    return (
        <View style={{ width: cardWidth }} className="bg-black/40 border border-white/10 rounded-2xl p-5">
            <View className="flex-row items-center space-x-6 mb-3">
                <FontAwesome name={icon} size={14} color={color} />
                <Text className="text-gray-400 text-xs uppercase tracking-wide">{label}</Text>
            </View>
            <Text className="text-white text-2xl font-bold">{value}</Text>
        </View>
    );
}

// Crop Health Card Component
function CropHealthCard({ crop, health, onPress }: { crop: any, health: any, onPress: () => void }) {
    return (
        <TouchableOpacity
            onPress={onPress}
            className="bg-black/40 border border-white/10 rounded-2xl p-6 active:bg-white/10"
        >
            <View className="flex-row items-center justify-between mb-4">
                <View className="flex-row items-center space-x-8">
                    <View style={{ backgroundColor: `${health.color}20`, borderColor: `${health.color}40` }} className="w-14 h-14 rounded-full items-center justify-center border">
                        <FontAwesome name={health.icon} size={22} color={health.color} />
                    </View>
                    <View>
                        <Text className="text-white text-lg font-bold mb-0.5">{crop.name}</Text>
                        <Text className="text-gray-400 text-xs">{crop.variety || 'Standard variety'}</Text>
                    </View>
                </View>
                <View style={{ backgroundColor: `${health.color}20`, borderColor: `${health.color}40` }} className="px-3 py-1.5 rounded-full border">
                    <Text style={{ color: health.color }} className="text-xs font-bold uppercase">{health.status}</Text>
                </View>
            </View>

            {/* Progress Bar */}
            <View className="bg-white/10 h-2.5 rounded-full overflow-hidden">
                <View
                    style={{ width: `${health.progress}%`, backgroundColor: health.color }}
                    className="h-full rounded-full"
                />
            </View>
            <Text className="text-gray-400 text-xs mt-3">Growth Progress: {health.progress}%</Text>
        </TouchableOpacity>
    );
}

// Financial Summary Card Component
function FinancialCard() {
    const [stats, setStats] = useState({ income: 0, expenses: 0, profit: 0, margin: 0 });

    useFocusEffect(
        useCallback(() => {
            loadFinances();
        }, [])
    );

    const loadFinances = async () => {
        try {
            const data = await financesService.getSummary();
            const profit = data.income - data.expenses;
            const margin = data.income > 0 ? Math.round((profit / data.income) * 100) : 0;
            setStats({
                income: data.income,
                expenses: data.expenses,
                profit: profit,
                margin: margin
            });
        } catch (e) {
            console.error("Failed to load finances");
        }
    };

    const totalVolume = stats.income + stats.expenses || 1; // Avoid divide by zero

    return (
        <View className="bg-black/40 border border-white/10 rounded-2xl p-6">
            {/* Top Stats */}
            <View className="flex-row justify-between mb-8">
                <View>
                    <Text className="text-gray-400 text-xs uppercase mb-2 font-bold tracking-wider">Net Profit</Text>
                    <Text className={`text-4xl font-bold ${stats.profit >= 0 ? 'text-lime-400' : 'text-rose-400'}`}>
                        {stats.profit.toLocaleString()} CFA
                    </Text>
                    <View className={`self-start px-3 py-1 rounded-md mt-2 border ${stats.profit >= 0 ? 'bg-lime-500/20 border-lime-500/30' : 'bg-rose-500/20 border-rose-500/30'}`}>
                        <Text className={`text-xs font-bold ${stats.profit >= 0 ? 'text-lime-400' : 'text-rose-400'}`}>
                            {stats.profit >= 0 ? '+' : ''}{stats.margin}% Margin
                        </Text>
                    </View>
                </View>
                <View className="items-end space-y-3 justify-center">
                    <View className="flex-row items-center space-x-6">
                        <View className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-sm shadow-emerald-500" />
                        <Text className="text-gray-400 text-xs font-medium">Income</Text>
                    </View>
                    <View className="flex-row items-center space-x-6">
                        <View className="w-2.5 h-2.5 rounded-full bg-rose-500 shadow-sm shadow-rose-500" />
                        <Text className="text-gray-400 text-xs font-medium">Expenses</Text>
                    </View>
                </View>
            </View>

            {/* Visual Bar */}
            <View className="h-4 bg-white/5 rounded-full flex-row overflow-hidden mb-5">
                <View style={{ flex: stats.income / totalVolume }} className="bg-emerald-500 h-full border-r-2 border-slate-900" />
                <View style={{ flex: stats.expenses / totalVolume }} className="bg-rose-500 h-full" />
            </View>

            {/* Legend / Values */}
            <View className="flex-row justify-between items-center mb-8">
                <View className="flex-row items-center space-x-6">
                    <FontAwesome name="arrow-up" size={12} color="#10b981" />
                    <Text className="text-emerald-400 text-xs font-bold">{stats.income.toLocaleString()} CFA</Text>
                </View>
                <View className="flex-row items-center space-x-6">
                    <FontAwesome name="arrow-down" size={12} color="#f43f5e" />
                    <Text className="text-rose-400 text-xs font-bold">{stats.expenses.toLocaleString()} CFA</Text>
                </View>
            </View>

            {/* Action Button */}
            <TouchableOpacity
                onPress={() => router.push('/monitoring/add-transaction')}
                className="w-full bg-white/5 py-4 rounded-xl border border-white/10 flex-row items-center justify-center space-x-6 active:bg-white/10"
            >
                <FontAwesome name="plus-circle" size={16} color="#9ca3af" />
                <Text className="text-gray-300 font-bold text-sm">Log Transaction</Text>
            </TouchableOpacity>
        </View>
    );
}
