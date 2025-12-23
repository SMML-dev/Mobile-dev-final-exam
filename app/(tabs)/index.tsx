import { View, Text, ScrollView, TouchableOpacity, Dimensions, Image, ImageBackground } from 'react-native';
import { Stack, router, Link } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import { weatherService } from '../../services/weather';
import { useState, useEffect } from 'react';
const { width } = Dimensions.get('window');

import { useFocusEffect } from '@react-navigation/native';
import { useCallback } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { tasksService } from '../../services/tasks';

// ... imports
import { marketService } from '../../services/market';

export default function DashboardScreen() {
  // State
  const [userData, setUserData] = useState({ name: "Loading...", location: "Senegal" });
  const [farmStats, setFarmStats] = useState({ totalCrops: 0, activeTasks: 0, farmSize: "-- ha", healthScore: 95 });
  const [weather, setWeather] = useState<any>(null);
  const [healthLabel, setHealthLabel] = useState('Optimal');
  const [marketPrices, setMarketPrices] = useState<any[]>([]);
  const [upcomingTasks, setUpcomingTasks] = useState<any[]>([]); // Real dynamic tasks

  useFocusEffect(
    useCallback(() => {
      loadDashboardData();
    }, [])
  );

  const loadDashboardData = async () => {
    try {
      // 1. Load Profile
      const profileString = await AsyncStorage.getItem('farm_profile_v2');
      if (profileString) {
        const profile = JSON.parse(profileString);
        setUserData({ name: profile.owner, location: profile.location });
        setFarmStats(prev => ({ ...prev, totalCrops: profile.crops, farmSize: profile.size + " ha" }));
      }

      // 2. Load Tasks
      const tasks = await tasksService.getAll();
      const pendingOnly = tasks.filter((t: any) => t.status !== 'completed');
      const activeTaskCount = pendingOnly.length;
      setFarmStats(prev => ({ ...prev, activeTasks: activeTaskCount }));

      // Process for dashboard preview (Top 3 Priority)
      const priorityOrder: any = { high: 0, medium: 1, low: 2 };
      const sortedTasks = [...pendingOnly].sort((a, b) => {
        const pMod = priorityOrder[a.priority] - priorityOrder[b.priority]; // Sort by priority
        if (pMod !== 0) return pMod;
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(); // Then by newest
      });

      setUpcomingTasks(sortedTasks.slice(0, 3).map((t: any) => ({
        id: t._id,
        title: t.title,
        due: t.dueDate ? new Date(t.dueDate).toLocaleDateString() : "Today", // Placeholder logic
        priority: t.priority
      })));

      // 3. Load Market Prices
      const prices = await marketService.getPrices();
      if (prices && prices.length > 0) {
        setMarketPrices(prices.slice(0, 2));
      }

    } catch (e) {
      console.error("Failed to load dashboard data", e);
    }
  };

  // ... rest of the file ...

  <View className="flex-row gap-4">
    {marketPrices.length > 0 ? (
      marketPrices.map((item) => (
        <MarketCard
          key={item.id}
          name={item.name.split(' (')[0]} // Shorten name for card
          price={item.price}
          trend={item.trend}
          percent={item.percent}
        />
      ))
    ) : (
      <>
        <MarketCard name="Loading..." price="--" trend="stable" percent="-" />
        <MarketCard name="Loading..." price="--" trend="stable" percent="-" />
      </>
    )}
  </View>

  const calculateHealth = () => {
    // ... logic uses weather but we can keep simple for now
    // Re-using existing logic logic if weather exists
    if (!weather) return;

    let score = 98;
    if (weather.current.temperature_2m > 35) score -= 10;
    if (weather.current.relative_humidity_2m < 20) score -= 5;
    score = Math.max(0, Math.min(100, score));

    setFarmStats(prev => ({ ...prev, healthScore: score }));

    if (score >= 90) setHealthLabel('Optimal');
    else if (score >= 75) setHealthLabel('Good');
    else if (score >= 60) setHealthLabel('Attention');
    else setHealthLabel('Critical');
  };

  useEffect(() => {
    loadWeather();
  }, []);

  useEffect(() => {
    if (weather) {
      calculateHealth();
    }
  }, [weather]);

  const loadWeather = async () => {
    try {
      const data = await weatherService.getCurrentWeather();
      setWeather(data);
    } catch (e) {
      console.log('Weather load failed', e);
    }
  };

  const weatherInfo = weather ? weatherService.getWeatherInfo(weather.current.weather_code) : { icon: 'sun-o', label: 'Loading...', color: '#fbbf24' };
  const temp = weather ? Math.round(weather.current.temperature_2m) : '--';
  const humidity = weather ? weather.current.relative_humidity_2m : '--';

  return (
    <View className="flex-1 bg-black">
      <Stack.Screen options={{ headerShown: false }} />
      <StatusBar style="light" />

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>

        {/* HERO SECTION - Enhanced Design */}
        <ImageBackground
          source={{ uri: 'https://images.unsplash.com/photo-1625246333195-58197bd47f26?q=80&w=1000&auto=format&fit=crop' }}
          className="relative pt-16 pb-12 px-6 overflow-hidden"
          imageStyle={{ opacity: 0.6 }}
        >
          {/* Gradient Overlay for Readability */}
          <LinearGradient
            colors={['transparent', '#000000']}
            className="absolute inset-0"
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
          />

          {/* Header Content */}
          <View className="flex-row justify-between items-start mb-8 z-10">
            <View>
              <View className="flex-row items-center space-x-2 mb-1">
                <View className="w-2 h-2 rounded-full bg-lime-500" />
                <Text className="text-gray-300 text-xs font-bold tracking-widest uppercase">Overview</Text>
              </View>
              <Text className="text-white text-4xl font-extrabold tracking-tight">
                Roots <Text className="text-lime-500">&</Text> Wings
              </Text>
              <View className="flex-row items-center space-x-2 mt-2 bg-white/10 self-start px-3 py-1 rounded-full border border-white/10 backdrop-blur-sm">
                <FontAwesome name="map-marker" size={12} color="#a3e635" />
                <Text className="text-gray-200 text-xs font-semibold">{userData.location}</Text>
              </View>
            </View>

            <TouchableOpacity onPress={() => router.push('/profile')} className="bg-white/10 p-1 rounded-full border border-white/20 shadow-lg">
              <View className="bg-lime-500 w-10 h-10 rounded-full items-center justify-center border border-white/20">
                <Text className="text-white font-bold text-sm">{userData.name.charAt(0)}L</Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* Featured Stats Card - "Glass" floating feel */}
          <View className="flex-row gap-4 mb-2 z-10">
            {/* Weather Card */}
            <View className="flex-1 bg-white/10 border border-white/20 rounded-3xl p-5 relative overflow-hidden backdrop-blur-md">
              <LinearGradient
                colors={['rgba(255,255,255,0.05)', 'rgba(255,255,255,0)']}
                className="absolute inset-0"
              />
              <View className="flex-row justify-between items-start mb-3">
                <View className="bg-amber-500/20 w-8 h-8 rounded-full items-center justify-center">
                  <FontAwesome name="sun-o" size={14} color="#fbbf24" />
                </View>
                <Text className="text-amber-200/80 font-bold text-[10px] uppercase tracking-wider bg-amber-500/10 px-2 py-1 rounded-lg">Weather</Text>
              </View>
              <Text className="text-white text-3xl font-bold">{temp}°</Text>
              <Text className="text-gray-400 text-xs mt-1 font-medium">{weatherInfo.label}</Text>
            </View>

            {/* Health Status Card */}
            <View className="flex-1 bg-white/10 border border-white/20 rounded-3xl p-5 relative overflow-hidden backdrop-blur-md">
              <LinearGradient
                colors={['rgba(255,255,255,0.05)', 'rgba(255,255,255,0)']}
                className="absolute inset-0"
              />
              <View className="flex-row justify-between items-start mb-3">
                <View className="bg-emerald-500/20 w-8 h-8 rounded-full items-center justify-center">
                  <FontAwesome name="heartbeat" size={14} color="#34d399" />
                </View>
                <Text className="text-emerald-200/80 font-bold text-[10px] uppercase tracking-wider bg-emerald-500/10 px-2 py-1 rounded-lg">Health</Text>
              </View>
              <Text className="text-white text-3xl font-bold">{farmStats.healthScore}%</Text>
              <Text className="text-gray-400 text-xs mt-1 font-medium">{healthLabel} Condition</Text>
            </View>
          </View>
        </ImageBackground>

        {/* MAIN CONTENT CONTAINER - Dark w/ subtle separation */}
        <View className="flex-1 px-6 pb-24">

          {/* Quick Actions Grid */}
          <View className="flex-row items-center mb-5 mt-4">
            <View className="w-1 h-6 bg-lime-500 rounded-full mr-3 shadow-[0_0_15px_rgba(132,204,22,0.6)]" />
            <Text className="text-white text-xl font-bold tracking-tight">Quick Actions</Text>
          </View>
          <View className="flex-row flex-wrap justify-between gap-3 mb-8">
            <ImageActionButton
              title="Crop Planning"
              subtitle="Manage"
              icon="leaf"
              route="/crop-planning"
              image="https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?q=80&w=500&auto=format&fit=crop"
            />
            <ImageActionButton
              title="Operations"
              subtitle="Tasks"
              icon="check-square-o"
              route="/operations"
              image="https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=500&auto=format&fit=crop"
            />
            <ImageActionButton
              title="Pest Scanner"
              subtitle="AI Scan"
              icon="camera"
              route="/scanner"
              image="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?q=80&w=500&auto=format&fit=crop"
              accent="#a855f7"
            />
            <ImageActionButton
              title="Monitor"
              subtitle="Stats"
              icon="bar-chart"
              route="/monitoring"
              image="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=500&auto=format&fit=crop"
            />
          </View>

          {/* Tasks Section */}
          <View className="mb-8">
            <View className="flex-row justify-between items-center mb-5">
              <View className="flex-row items-center">
                <View className="w-1 h-6 bg-amber-500 rounded-full mr-3 shadow-[0_0_15px_rgba(245,158,11,0.6)]" />
                <Text className="text-white text-xl font-bold tracking-tight">Today's Operations</Text>
              </View>
              <TouchableOpacity
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  router.push('/daily-tasks');
                }}
                className="bg-white/10 px-4 py-2 rounded-xl active:bg-white/20 border border-white/5"
              >
                <Text className="text-gray-300 text-xs font-bold">View All</Text>
              </TouchableOpacity>
            </View>
            <View className="space-y-3">
              {upcomingTasks.map(task => (
                <TaskItem key={task.id} task={task} />
              ))}
            </View>
          </View>

          {/* Farm Stats Overview - Visual Cards */}
          <View className="mb-8">
            <View className="flex-row items-center mb-5">
              <View className="w-1 h-6 bg-blue-500 rounded-full mr-3 shadow-[0_0_15px_rgba(59,130,246,0.6)]" />
              <Text className="text-white text-xl font-bold tracking-tight">Farm Overview</Text>
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 12 }}>
              <View className="bg-white/5 border border-white/10 rounded-2xl p-4 w-32 items-center justify-center backdrop-blur-sm">
                <View className="bg-lime-500/20 w-10 h-10 rounded-full items-center justify-center mb-2">
                  <FontAwesome name="leaf" size={16} color="#4ade80" />
                </View>
                <Text className="text-white font-bold text-xl">{farmStats.totalCrops}</Text>
                <Text className="text-gray-400 text-[10px] uppercase font-bold tracking-wider">Active Crops</Text>
              </View>

              <View className="bg-white/5 border border-white/10 rounded-2xl p-4 w-32 items-center justify-center backdrop-blur-sm">
                <View className="bg-amber-500/20 w-10 h-10 rounded-full items-center justify-center mb-2">
                  <FontAwesome name="tasks" size={16} color="#fbbf24" />
                </View>
                <Text className="text-white font-bold text-xl">{farmStats.activeTasks}</Text>
                <Text className="text-gray-400 text-[10px] uppercase font-bold tracking-wider">Pending Tasks</Text>
              </View>

              <View className="bg-white/5 border border-white/10 rounded-2xl p-4 w-32 items-center justify-center backdrop-blur-sm">
                <View className="bg-blue-500/20 w-10 h-10 rounded-full items-center justify-center mb-2">
                  <FontAwesome name="map" size={16} color="#3b82f6" />
                </View>
                <Text className="text-white font-bold text-xl">{farmStats.farmSize}</Text>
                <Text className="text-gray-400 text-[10px] uppercase font-bold tracking-wider">Total Area</Text>
              </View>
            </ScrollView>
          </View>

          {/* Market Prices */}
          <View className="mb-8">
            <View className="flex-row justify-between items-center mb-5 z-50">
              <View className="flex-row items-center">
                <View className="w-1 h-6 bg-emerald-500 rounded-full mr-3 shadow-[0_0_15px_rgba(16,185,129,0.6)]" />
                <Text className="text-white text-xl font-bold tracking-tight">Market Prices</Text>
              </View>
              <TouchableOpacity
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  console.log("Navigating to Market");
                  router.push('/market');
                }}
                className="bg-white/10 px-4 py-2 rounded-xl active:bg-white/20 border border-white/5"
              >
                <Text className="text-gray-300 text-xs font-bold">See All</Text>
              </TouchableOpacity>
            </View>
            <View className="flex-row gap-4">
              <MarketCard name="Onion (Violet)" price="6,500" trend="up" percent="5.2" />
              <MarketCard name="Potato (Local)" price="7,000" trend="up" percent="3.8" />
            </View>
          </View>

        </View>
      </ScrollView>
    </View>
  );
}

// --- COMPONENTS ---


function ImageActionButton({ title, subtitle, icon, image, route, accent = "#84cc16" }: any) {
  const itemWidth = (width - 48 - 12) / 2; // 2 items per row with gap

  return (
    <TouchableOpacity
      onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); router.push(route); }}
      style={{ width: itemWidth, height: itemWidth * 0.7 }}
      className="rounded-2xl overflow-hidden relative active:opacity-90 transition-opacity"
    >
      <Image source={{ uri: image }} className="absolute inset-0 w-full h-full" resizeMode="cover" />
      <LinearGradient
        colors={['rgba(0,0,0,0.3)', 'rgba(0,0,0,0.85)']}
        className="absolute inset-0"
      />

      <View className="absolute top-3 right-3 bg-black/40 w-8 h-8 rounded-full items-center justify-center backdrop-blur-sm border border-white/10">
        <FontAwesome name={icon} size={12} color={accent} />
      </View>

      <View className="absolute bottom-3 left-3 right-3">
        <Text className="text-gray-300 text-[10px] font-bold uppercase tracking-wider mb-0.5">{subtitle}</Text>
        <Text className="text-white font-bold text-sm shadow-md" numberOfLines={1}>{title}</Text>
      </View>
    </TouchableOpacity>
  )
}

function ActionButton({ icon, label, route, color }: any) {
  return (
    <TouchableOpacity
      onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); router.push(route); }}
      className="flex-1 aspect-square bg-white/5 border border-white/10 rounded-2xl items-center justify-center space-y-2 active:bg-white/10"
    >
      <View style={{ backgroundColor: `${color}15` }} className="w-10 h-10 rounded-full items-center justify-center">
        <FontAwesome name={icon} size={18} color={color} />
      </View>
      <Text className="text-gray-300 text-xs font-semibold">{label}</Text>
    </TouchableOpacity>
  );
}

function TaskItem({ task }: any) {
  const priorityColor = task.priority === 'high' ? '#ef4444' : task.priority === 'medium' ? '#f59e0b' : '#3b82f6';
  return (
    <View className="flex-row items-center bg-neutral-900/80 border border-white/5 rounded-2xl p-4 active:bg-neutral-800 transition-colors">
      <View style={{ backgroundColor: priorityColor }} className="w-1.5 h-10 rounded-full mr-4 shadow-lg" />
      <View className="flex-1">
        <Text className="text-white font-semibold text-lg tracking-tight mb-1">{task.title}</Text>
      </View>

      <View style={{ backgroundColor: `${priorityColor}15`, borderColor: `${priorityColor}30` }} className="px-3 py-1.5 rounded-lg border">
        <Text style={{ color: priorityColor }} className="text-[10px] font-bold uppercase tracking-wider">{task.priority}</Text>
      </View>
    </View>
  )
}

function StatRow({ label, value, icon, color, last }: any) {
  return (
    <View className="flex-row items-center justify-between p-4">
      <View className="flex-row items-center">
        <View style={{ backgroundColor: `${color}15` }} className="w-8 h-8 rounded-lg items-center justify-center">
          <FontAwesome name={icon} size={14} color={color} />
        </View>
        <Text className="text-gray-300 font-medium ml-4">{label}</Text>
      </View>
      <Text className="text-white font-bold text-lg">{value}</Text>
    </View>
  )
}

function MarketCard({ name, price, trend, percent }: any) {
  return (
    <View className="flex-1 bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-3xl p-5 backdrop-blur-md">
      <View className="flex-row justify-between items-start mb-2">
        <Text className="text-gray-400 text-[10px] uppercase font-bold tracking-widest">{name}</Text>
        <FontAwesome name="line-chart" size={12} color="#4ade80" />
      </View>
      <Text className="text-white text-2xl font-bold mb-2 tracking-tight">{price}<Text className="text-sm text-gray-500 font-normal"> FCFA</Text></Text>
      <View className="flex-row items-center space-x-1 bg-green-500/10 self-start px-2 py-0.5 rounded-md border border-green-500/20">
        <FontAwesome name="arrow-up" size={10} color="#4ade80" />
        <Text className="text-green-400 text-xs font-bold">{percent}%</Text>
      </View>
    </View>
  )
}
