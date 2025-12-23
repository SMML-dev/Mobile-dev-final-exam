import { View, Text, TouchableOpacity, ScrollView, Alert, Switch } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { FontAwesome } from '@expo/vector-icons';
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function PrivacyScreen() {
    const router = useRouter();
    const [twoFactor, setTwoFactor] = useState(true);

    useEffect(() => {
        AsyncStorage.getItem('privacy_2fa').then(val => {
            if (val !== null) setTwoFactor(JSON.parse(val));
        });
    }, []);

    const toggle2FA = async (val: boolean) => {
        setTwoFactor(val);
        await AsyncStorage.setItem('privacy_2fa', JSON.stringify(val));
    };

    return (
        <SafeAreaView className="flex-1 bg-slate-950" edges={['top', 'left', 'right']}>
            <Stack.Screen options={{ headerShown: false }} />
            <StatusBar style="light" />

            <View className="px-6 pb-6 border-b border-white/10 flex-row items-center space-x-4 pt-4">
                <TouchableOpacity onPress={() => router.back()} className="bg-white/10 p-3 rounded-full">
                    <FontAwesome name="arrow-left" size={20} color="white" />
                </TouchableOpacity>
                <Text className="text-white text-2xl font-bold">Privacy & Security</Text>
            </View>

            <ScrollView className="flex-1 p-6">
                <Text className="text-gray-400 text-sm font-bold uppercase mb-4 tracking-wider">Account Security</Text>

                <TouchableOpacity
                    className="bg-white/5 p-5 rounded-xl border border-white/5 mb-4 flex-row items-center justify-between"
                    onPress={() => router.push('/profile/change-password')}
                >
                    <View className="flex-row items-center space-x-3">
                        <View className="bg-blue-500/20 p-2 rounded-lg">
                            <FontAwesome name="key" size={16} color="#3b82f6" />
                        </View>
                        <Text className="text-white font-bold text-lg">Change Password</Text>
                    </View>
                    <FontAwesome name="chevron-right" size={14} color="#6b7280" />
                </TouchableOpacity>

                <View className="bg-white/5 p-5 rounded-xl border border-white/5 mb-4 flex-row items-center justify-between">
                    <View className="flex-row items-center space-x-3">
                        <View className="bg-purple-500/20 p-2 rounded-lg">
                            <FontAwesome name="shield" size={16} color="#a855f7" />
                        </View>
                        <Text className="text-white font-bold text-lg">Two-Factor Auth</Text>
                    </View>
                    <Switch
                        trackColor={{ false: "#374151", true: "#a855f7" }}
                        thumbColor={twoFactor ? "#ffffff" : "#f4f3f4"}
                        onValueChange={toggle2FA}
                        value={twoFactor}
                    />
                </View>

                <Text className="text-gray-400 text-sm font-bold uppercase mb-4 mt-6 tracking-wider">Data & Privacy</Text>

                <TouchableOpacity
                    className="bg-white/5 p-5 rounded-xl border border-white/5 mb-4 flex-row items-center justify-between"
                    onPress={() => Alert.alert('Data Export', 'Your data export request has been queued.')}
                >
                    <View className="flex-row items-center space-x-3">
                        <View className="bg-green-500/20 p-2 rounded-lg">
                            <FontAwesome name="download" size={16} color="#22c55e" />
                        </View>
                        <Text className="text-white font-bold text-lg">Download My Data</Text>
                    </View>
                    <FontAwesome name="chevron-right" size={14} color="#6b7280" />
                </TouchableOpacity>

                <TouchableOpacity
                    className="bg-red-500/10 p-5 rounded-xl border border-red-500/20 mt-8 flex-row items-center justify-between"
                    onPress={() => Alert.alert('Delete Account', 'This action cannot be undone. Are you sure?', [{ text: 'Cancel' }, { text: 'Delete', style: 'destructive' }])}
                >
                    <View className="flex-row items-center space-x-3">
                        <FontAwesome name="trash" size={16} color="#ef4444" />
                        <Text className="text-red-400 font-bold text-lg">Delete Account</Text>
                    </View>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}
