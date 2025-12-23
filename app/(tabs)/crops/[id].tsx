import { View, Text, ScrollView, TouchableOpacity, Image, Dimensions, ImageBackground } from 'react-native';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome } from '@expo/vector-icons';
import { useState, useEffect } from 'react';
import { cropsService } from '../../../services/crops';

const { width } = Dimensions.get('window');

export default function CropDetailScreen() {
    const { id } = useLocalSearchParams();
    const [crop, setCrop] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCrop();
    }, [id]);

    const fetchCrop = async () => {
        try {
            const data = await cropsService.getById(id as string);
            setCrop(data);
        } catch (error) {
            console.error('Failed to fetch crop:', error);
        } finally {
            setLoading(false);
        }
    };

    const getCropHealth = () => {
        if (!crop) return { status: 'Unknown', color: '#6b7280', progress: 0, icon: 'question-circle' };

        const daysPlanted = Math.floor(
            (new Date().getTime() - new Date(crop.plantingDate).getTime()) / (1000 * 60 * 60 * 24)
        );

        if (daysPlanted < 7) return { status: 'Seedling', color: '#84cc16', icon: 'leaf', progress: 20 };
        if (daysPlanted < 30) return { status: 'Growing', color: '#22c55e', icon: 'arrow-up', progress: 50 };
        if (daysPlanted < 60) return { status: 'Flowering', color: '#eab308', icon: 'sun-o', progress: 75 };
        if (daysPlanted < 90) return { status: 'Maturing', color: '#f97316', icon: 'clock-o', progress: 90 };
        return { status: 'Ready to Harvest', color: '#06b6d4', icon: 'check-circle', progress: 100 };
    };

    const health = getCropHealth();
    const daysPlanted = crop ? Math.floor(
        (new Date().getTime() - new Date(crop.plantingDate).getTime()) / (1000 * 60 * 60 * 24)
    ) : 0;

    if (loading) {
        return (
            <View className="flex-1 bg-slate-950 items-center justify-center">
                <Stack.Screen options={{ headerShown: false }} />
                <Text className="text-white">Loading...</Text>
            </View>
        );
    }

    if (!crop) {
        return (
            <View className="flex-1 bg-slate-950 items-center justify-center">
                <Stack.Screen options={{ headerShown: false }} />
                <Text className="text-white">Crop not found</Text>
                <TouchableOpacity onPress={() => router.back()} className="mt-4 bg-lime-500 px-6 py-3 rounded-full">
                    <Text className="text-white font-bold">Go Back</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View className="flex-1 bg-slate-950">
            <Stack.Screen options={{ headerShown: false }} />
            <StatusBar style="light" />

            <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
                {/* HERO IMAGE */}
                <View className="h-80 relative">
                    <ImageBackground
                        source={{ uri: 'https://images.unsplash.com/photo-1625246333195-58197bd47f26?q=80&w=2672&auto=format&fit=crop' }}
                        className="w-full h-full"
                        resizeMode="cover"
                    >
                        <LinearGradient
                            colors={['rgba(2, 6, 23, 0.4)', 'rgba(2, 6, 23, 1)']}
                            className="absolute inset-0"
                        />

                        {/* Back Button */}
                        <TouchableOpacity
                            onPress={() => router.back()}
                            className="absolute top-12 left-6 bg-black/40 p-3 rounded-full backdrop-blur-md"
                        >
                            <FontAwesome name="arrow-left" size={20} color="white" />
                        </TouchableOpacity>

                        {/* Crop Badge */}
                        <View className="absolute bottom-6 left-6 right-6">
                            <View className="flex-row items-center space-x-2 mb-2 bg-lime-500/20 self-start px-3 py-1 rounded-full border border-lime-500/30">
                                <FontAwesome name="leaf" size={12} color="#84cc16" />
                                <Text className="text-lime-300 text-xs font-bold tracking-wider uppercase">Crop Profile</Text>
                            </View>
                            <Text className="text-5xl text-white font-bold mb-1">{crop.name}</Text>
                            <Text className="text-gray-300 text-lg">{crop.variety || 'Standard Variety'}</Text>
                        </View>
                    </ImageBackground>
                </View>

                {/* HEALTH OVERVIEW */}
                <View className="px-6 -mt-12 mb-6">
                    <View className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-md">
                        <View className="flex-row items-center justify-between mb-4">
                            <View className="flex-row items-center space-x-3">
                                <View style={{ backgroundColor: `${health.color}20`, borderColor: `${health.color}40` }} className="w-14 h-14 rounded-full items-center justify-center border-2">
                                    <FontAwesome name={health.icon} size={24} color={health.color} />
                                </View>
                                <View>
                                    <Text className="text-gray-400 text-xs uppercase tracking-wide">Current Status</Text>
                                    <Text style={{ color: health.color }} className="text-xl font-bold">{health.status}</Text>
                                </View>
                            </View>
                            <View className="bg-white/10 px-4 py-2 rounded-full">
                                <Text className="text-white font-bold text-sm">{health.progress}%</Text>
                            </View>
                        </View>

                        <View className="bg-white/10 h-3 rounded-full overflow-hidden mb-3">
                            <View
                                style={{ width: `${health.progress}%`, backgroundColor: health.color }}
                                className="h-full rounded-full"
                            />
                        </View>
                        <Text className="text-gray-400 text-xs text-center">Growth Progress</Text>
                    </View>
                </View>

                {/* STATISTICS */}
                <View className="px-6 mb-6">
                    <Text className="text-white text-xl font-bold mb-4">Statistics</Text>
                    <View className="flex-row flex-wrap gap-3">
                        <StatCard icon="calendar" label="Days Planted" value={daysPlanted.toString()} color="#3b82f6" />
                        <StatCard icon="tint" label="Water Needs" value="Medium" color="#06b6d4" />
                        <StatCard icon="sun-o" label="Sunlight" value="8-10h" color="#f59e0b" />
                        <StatCard icon="leaf" label="Health" value="Good" color="#22c55e" />
                    </View>
                </View>

                {/* TIMELINE */}
                <View className="px-6 mb-6">
                    <Text className="text-white text-xl font-bold mb-4">Growth Timeline</Text>
                    <View className="bg-white/5 border border-white/10 rounded-2xl p-5">
                        <TimelineItem
                            icon="check-circle"
                            title="Planted"
                            date={new Date(crop.plantingDate).toLocaleDateString()}
                            color="#22c55e"
                            completed
                        />
                        <TimelineItem
                            icon="arrow-up"
                            title="Sprouted"
                            date={daysPlanted >= 7 ? 'Completed' : `In ${7 - daysPlanted} days`}
                            color="#84cc16"
                            completed={daysPlanted >= 7}
                        />
                        <TimelineItem
                            icon="sun-o"
                            title="Flowering"
                            date={daysPlanted >= 30 ? 'Completed' : `In ${30 - daysPlanted} days`}
                            color="#eab308"
                            completed={daysPlanted >= 30}
                        />
                        <TimelineItem
                            icon="clock-o"
                            title="Maturing"
                            date={daysPlanted >= 60 ? 'Completed' : `In ${60 - daysPlanted} days`}
                            color="#f97316"
                            completed={daysPlanted >= 60}
                            last
                        />
                    </View>
                </View>

                {/* ACTIONS */}
                <View className="px-6 mb-24">
                    <Text className="text-white text-xl font-bold mb-4">Quick Actions</Text>
                    <View className="space-y-3">
                        <ActionRow icon="camera" label="Add Photo" color="#8b5cf6" onPress={() => { }} />
                        <ActionRow icon="pencil" label="Add Note" color="#3b82f6" onPress={() => { }} />
                        <ActionRow icon="exclamation-triangle" label="Report Issue" color="#ef4444" onPress={() => { }} />
                    </View>
                </View>
            </ScrollView>
        </View>
    );
}

function StatCard({ icon, label, value, color }: { icon: any, label: string, value: string, color: string }) {
    const cardWidth = (width - 60) / 2;
    return (
        <View style={{ width: cardWidth }} className="bg-white/5 border border-white/10 rounded-2xl p-4">
            <FontAwesome name={icon} size={16} color={color} style={{ marginBottom: 8 }} />
            <Text className="text-gray-400 text-xs uppercase tracking-wide mb-1">{label}</Text>
            <Text className="text-white text-xl font-bold">{value}</Text>
        </View>
    );
}

function TimelineItem({ icon, title, date, color, completed, last }: any) {
    return (
        <View className="flex-row items-start">
            <View className="items-center mr-4">
                <View
                    style={{ backgroundColor: completed ? color : '#374151', borderColor: color }}
                    className="w-10 h-10 rounded-full items-center justify-center border-2"
                >
                    <FontAwesome name={icon} size={16} color={completed ? 'white' : '#6b7280'} />
                </View>
                {!last && <View className="w-0.5 h-12 bg-white/10 mt-2" />}
            </View>
            <View className="flex-1 pb-4">
                <Text className={`text-lg font-bold ${completed ? 'text-white' : 'text-gray-500'}`}>{title}</Text>
                <Text className="text-gray-400 text-sm">{date}</Text>
            </View>
        </View>
    );
}

function ActionRow({ icon, label, color, onPress }: any) {
    return (
        <TouchableOpacity
            onPress={onPress}
            className="bg-white/5 border border-white/10 rounded-2xl p-4 active:bg-white/10 flex-row items-center space-x-4"
        >
            <View style={{ backgroundColor: `${color}20` }} className="w-12 h-12 rounded-full items-center justify-center">
                <FontAwesome name={icon} size={18} color={color} />
            </View>
            <Text className="text-white font-semibold flex-1">{label}</Text>
            <FontAwesome name="chevron-right" size={14} color="#6b7280" />
        </TouchableOpacity>
    );
}
