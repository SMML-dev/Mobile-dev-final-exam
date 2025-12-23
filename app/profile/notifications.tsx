import { View, Text, TouchableOpacity, Switch, ScrollView } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { FontAwesome } from '@expo/vector-icons';
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function NotificationsScreen() {
    const router = useRouter();
    const [pushEnabled, setPushEnabled] = useState(true);
    const [emailEnabled, setEmailEnabled] = useState(false);
    const [marketingEnabled, setMarketingEnabled] = useState(false);
    const [weatherAlerts, setWeatherAlerts] = useState(true);

    useEffect(() => {
        const loadSettings = async () => {
            try {
                const stored = await AsyncStorage.getItem('user_notifications');
                if (stored) {
                    const settings = JSON.parse(stored);
                    setPushEnabled(settings.pushEnabled ?? true);
                    setEmailEnabled(settings.emailEnabled ?? false);
                    setMarketingEnabled(settings.marketingEnabled ?? false);
                    setWeatherAlerts(settings.weatherAlerts ?? true);
                }
            } catch (e) {
                console.error('Failed to load notifications', e);
            }
        };
        loadSettings();
    }, []);

    const saveSettings = async (updates: any) => {
        const current = { pushEnabled, emailEnabled, marketingEnabled, weatherAlerts };
        const newSettings = { ...current, ...updates };
        try {
            await AsyncStorage.setItem('user_notifications', JSON.stringify(newSettings));
        } catch (e) {
            console.error('Failed to save notifications', e);
        }
    };

    const togglePush = (val: boolean) => { setPushEnabled(val); saveSettings({ pushEnabled: val }); };
    const toggleEmail = (val: boolean) => { setEmailEnabled(val); saveSettings({ emailEnabled: val }); };
    const toggleMarketing = (val: boolean) => { setMarketingEnabled(val); saveSettings({ marketingEnabled: val }); };
    const toggleWeather = (val: boolean) => { setWeatherAlerts(val); saveSettings({ weatherAlerts: val }); };

    return (
        <SafeAreaView className="flex-1 bg-slate-950" edges={['top', 'left', 'right']}>
            <Stack.Screen options={{ headerShown: false }} />
            <StatusBar style="light" />

            <View className="px-6 pb-6 border-b border-white/10 flex-row items-center space-x-4 pt-4">
                <TouchableOpacity onPress={() => router.back()} className="bg-white/10 p-3 rounded-full">
                    <FontAwesome name="arrow-left" size={20} color="white" />
                </TouchableOpacity>
                <Text className="text-white text-2xl font-bold">Notifications</Text>
            </View>

            <ScrollView className="flex-1 p-6">
                <Text className="text-gray-400 text-sm font-bold uppercase mb-4 tracking-wider">General Alerts</Text>

                <NotificationRow
                    label="Push Notifications"
                    desc="Receive alerts on your device"
                    value={pushEnabled}
                    onValueChange={togglePush}
                />

                <NotificationRow
                    label="Email Digest"
                    desc="Weekly summary of farm stats"
                    value={emailEnabled}
                    onValueChange={toggleEmail}
                />

                <Text className="text-gray-400 text-sm font-bold uppercase mb-4 mt-6 tracking-wider">Farm Updates</Text>

                <NotificationRow
                    label="Weather Alerts"
                    desc="Storm and frost warnings"
                    value={weatherAlerts}
                    onValueChange={toggleWeather}
                />

                <NotificationRow
                    label="Marketing"
                    desc="New features and offers"
                    value={marketingEnabled}
                    onValueChange={toggleMarketing}
                />
            </ScrollView>
        </SafeAreaView>
    );
}

function NotificationRow({ label, desc, value, onValueChange }: any) {
    return (
        <View className="flex-row items-center justify-between mb-6 bg-white/5 p-4 rounded-xl border border-white/5">
            <View className="flex-1 pr-4">
                <Text className="text-white font-bold text-lg">{label}</Text>
                <Text className="text-gray-400 text-sm mt-1">{desc}</Text>
            </View>
            <Switch
                trackColor={{ false: "#374151", true: "#84cc16" }}
                thumbColor={value ? "#ffffff" : "#f4f3f4"}
                ios_backgroundColor="#374151"
                onValueChange={onValueChange}
                value={value}
            />
        </View>
    );
}
