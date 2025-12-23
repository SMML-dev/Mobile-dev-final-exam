import { View, Text, ScrollView, TouchableOpacity, Dimensions, ImageBackground, ActivityIndicator } from 'react-native';
import { Stack, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome } from '@expo/vector-icons';
import { useState, useEffect } from 'react';
import { weatherService } from '../../services/weather';

const { width } = Dimensions.get('window');

export default function WeatherScreen() {
    const [weather, setWeather] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadWeather();
    }, []);

    const loadWeather = async () => {
        try {
            const data = await weatherService.getCurrentWeather();
            setWeather(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    if (loading || !weather) {
        return (
            <View className="flex-1 bg-slate-950 result-center justify-center items-center">
                <ActivityIndicator size="large" color="#fbbf24" />
                <Text className="text-gray-400 mt-4">Loading Forecast...</Text>
            </View>
        );
    }

    const currentInfo = weatherService.getWeatherInfo(weather.current.weather_code);

    const currentWeather = {
        temp: Math.round(weather.current.temperature_2m),
        condition: currentInfo.label,
        humidity: weather.current.relative_humidity_2m,
        windSpeed: weather.current.wind_speed_10m,
        feelsLike: Math.round(weather.current.apparent_temperature),
        icon: currentInfo.icon,
        color: currentInfo.color
    };

    const forecast = weather.daily.time.map((t: string, i: number) => {
        const info = weatherService.getWeatherInfo(weather.daily.weather_code[i]);
        const date = new Date(t);
        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        return {
            day: i === 0 ? 'Today' : days[date.getDay()],
            high: Math.round(weather.daily.temperature_2m_max[i]),
            low: Math.round(weather.daily.temperature_2m_min[i]),
            condition: info.label,
            icon: info.icon,
            color: info.color,
            rainfall: 0 // Placeholder as API url didn't include precip
        };
    });

    const recommendations = [
        { id: 1, title: 'Watering Schedule', desc: 'Good day for irrigation. Morning watering recommended.', icon: 'tint', color: '#3b82f6' },
        { id: 2, title: 'Pest Control', desc: 'Low humidity ideal for pesticide application.', icon: 'bug', color: '#ef4444' },
        { id: 3, title: 'Planting Window', desc: 'Favorable conditions for sowing millet seeds.', icon: 'leaf', color: '#22c55e' },
    ];

    return (
        <View className="flex-1 bg-slate-950">
            <Stack.Screen options={{ headerShown: false }} />
            <StatusBar style="light" />

            {/* BACKGROUND */}
            <ImageBackground
                source={{ uri: 'https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?q=80&w=2592&auto=format&fit=crop' }}
                className="absolute inset-0 w-full h-full"
                resizeMode="cover"
            >
                <LinearGradient
                    colors={['rgba(0,0,0,0.6)', 'rgba(0,0,0,0.95)']}
                    style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }}
                />
            </ImageBackground>

            <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
                {/* HEADER */}
                <View className="pt-16 px-6 pb-6">
                    <TouchableOpacity
                        onPress={() => router.back()}
                        className="bg-white/10 p-3 rounded-full self-start mb-6 border border-white/20"
                    >
                        <FontAwesome name="arrow-left" size={20} color="white" />
                    </TouchableOpacity>

                    <View className="flex-row items-center space-x-2 mb-3 bg-blue-500/20 self-start px-3 py-1 rounded-full border border-blue-500/30">
                        <FontAwesome name="cloud" size={12} color="#3b82f6" />
                        <Text className="text-blue-300 text-xs font-bold tracking-wider uppercase">Weather Forecast</Text>
                    </View>

                    <Text className="text-5xl text-white font-light mb-2">
                        {currentWeather.temp}°C
                    </Text>
                    <Text className="text-gray-300 text-xl mb-1">{currentWeather.condition}</Text>
                    <View className="flex-row items-center space-x-2">
                        <FontAwesome name="map-marker" size={14} color="#9ca3af" />
                        <Text className="text-gray-400">Mboro, Thies, Senegal</Text>
                    </View>
                </View>

                {/* CURRENT CONDITIONS */}
                <View className="px-6 mb-6">
                    <View className="bg-black/40 border border-white/10 rounded-3xl p-6 backdrop-blur-md">
                        <Text className="text-white text-lg font-bold mb-4">Current Conditions</Text>
                        <View className="flex-row flex-wrap gap-4">
                            <ConditionItem icon="thermometer-half" label="Feels Like" value={`${currentWeather.feelsLike}°C`} />
                            <ConditionItem icon="tint" label="Humidity" value={`${currentWeather.humidity}%`} />
                            <ConditionItem icon="flag" label="Wind" value={`${currentWeather.windSpeed} km/h`} />
                            <ConditionItem icon="sun-o" label="UV Index" value="High" />
                        </View>
                    </View>
                </View>

                {/* 7-DAY FORECAST */}
                <View className="px-6 mb-6">
                    <Text className="text-white text-xl font-bold mb-4">7-Day Forecast</Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row gap-3">
                        {forecast.map((day: any, index: number) => (
                            <ForecastCard key={index} day={day} />
                        ))}
                    </ScrollView>
                </View>

                {/* AGRICULTURAL RECOMMENDATIONS */}
                <View className="px-6 mb-24">
                    <Text className="text-white text-xl font-bold mb-4">Farm Recommendations</Text>
                    <View className="space-y-3">
                        {recommendations.map((rec) => (
                            <RecommendationCard key={rec.id} recommendation={rec} />
                        ))}
                    </View>
                </View>
            </ScrollView>
        </View>
    );
}

function ConditionItem({ icon, label, value }: { icon: any, label: string, value: string }) {
    return (
        <View className="flex-1 min-w-[120px]">
            <View className="flex-row items-center space-x-2 mb-1">
                <FontAwesome name={icon} size={14} color="#9ca3af" />
                <Text className="text-gray-400 text-xs uppercase tracking-wide">{label}</Text>
            </View>
            <Text className="text-white text-xl font-bold">{value}</Text>
        </View>
    );
}

function ForecastCard({ day }: { day: any }) {
    return (
        <View className="bg-black/40 border border-white/10 rounded-2xl p-4 w-28">
            <Text className="text-white font-bold text-center mb-3">{day.day}</Text>
            <FontAwesome name={day.icon} size={32} color={day.color || "#f59e0b"} style={{ alignSelf: 'center', marginBottom: 12 }} />
            <View className="items-center space-y-1">
                <Text className="text-white text-lg font-bold">{day.high}°</Text>
                <Text className="text-gray-400 text-sm">{day.low}°</Text>
                {day.rainfall > 0 && (
                    <View className="flex-row items-center space-x-1 mt-2">
                        <FontAwesome name="tint" size={10} color="#3b82f6" />
                        <Text className="text-blue-400 text-xs">{day.rainfall}mm</Text>
                    </View>
                )}
            </View>
        </View>
    );
}

function RecommendationCard({ recommendation }: { recommendation: any }) {
    return (
        <View className="bg-black/40 border border-white/10 rounded-2xl p-5">
            <View className="flex-row items-start space-x-4">
                <View style={{ backgroundColor: `${recommendation.color}20` }} className="w-12 h-12 rounded-full items-center justify-center">
                    <FontAwesome name={recommendation.icon} size={20} color={recommendation.color} />
                </View>
                <View className="flex-1">
                    <Text className="text-white font-bold text-base mb-1">{recommendation.title}</Text>
                    <Text className="text-gray-400 text-sm leading-5">{recommendation.desc}</Text>
                </View>
            </View>
        </View>
    );
}
