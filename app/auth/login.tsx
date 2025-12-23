import { View, Text, TextInput, TouchableOpacity, Alert, KeyboardAvoidingView, Platform, ScrollView, ImageBackground } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Stack, router } from 'expo-router';
import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { authService } from '../../services/auth';

export default function LoginScreen() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        console.log('Login button pressed');
        if (!email || !password) {
            console.log('Validation failed');
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        try {
            setLoading(true);
            console.log('Attempting login...');
            const data = await authService.login({ email, password });
            console.log('Login successful:', data);

            if (data.access_token) {
                await AsyncStorage.setItem('token', data.access_token);
                console.log('Token stored securely');
            } else {
                console.warn('No access_token received');
            }

            router.replace('/(tabs)');
        } catch (error: any) {
            console.error('Login error:', error);
            const errorMsg = error.response?.data?.message || error.message || 'Unable to connect to server. Please check your connection.';
            Alert.alert('Login Failed', errorMsg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <View className="flex-1 bg-black">
            <Stack.Screen options={{ headerShown: false }} />
            <StatusBar style="light" />

            {/* Background Image - Dawn/Sunrise for Login */}
            <ImageBackground
                source={{ uri: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1000&auto=format&fit=crop' }}
                className="flex-1"
                resizeMode="cover"
            >
                {/* Dark Overlay */}
                <View className="absolute inset-0 bg-black/60" pointerEvents="none" />
                <View className="absolute inset-0" style={{ backgroundColor: 'rgba(0,0,0,0.7)' }} pointerEvents="none" />

                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    className="flex-1 z-10"
                >
                    <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 24 }}>

                        <View className="bg-white/10 p-8 rounded-3xl border border-white/20 backdrop-blur-lg shadow-2xl relative z-50">
                            <View className="mb-8">
                                <Text className="text-lime-400 font-bold tracking-widest uppercase text-xs mb-2">Welcome Back</Text>
                                <Text className="text-4xl font-bold text-white mb-2">Your Harvest Awaits.</Text>
                                <Text className="text-gray-300 text-base">Cultivate your legacy.</Text>
                            </View>

                            <View className="space-y-6">
                                <View>
                                    <Text className="text-gray-300 mb-2 font-medium ml-1">Email Address</Text>
                                    <TextInput
                                        className="bg-black/30 border border-white/10 rounded-xl p-4 text-white text-lg placeholder-gray-500 focus:border-lime-500 transition-colors"
                                        placeholder="farmer@example.com"
                                        placeholderTextColor="#6b7280"
                                        value={email}
                                        onChangeText={setEmail}
                                        autoCapitalize="none"
                                        keyboardType="email-address"
                                    />
                                </View>

                                <View>
                                    <Text className="text-gray-300 mb-2 font-medium ml-1">Password</Text>
                                    <TextInput
                                        className="bg-black/30 border border-white/10 rounded-xl p-4 text-white text-lg placeholder-gray-500 focus:border-lime-500 transition-colors"
                                        placeholder="••••••••"
                                        placeholderTextColor="#6b7280"
                                        value={password}
                                        onChangeText={setPassword}
                                        secureTextEntry
                                    />
                                </View>

                                <TouchableOpacity
                                    onPress={handleLogin}
                                    disabled={loading}
                                    className={`bg-lime-500 h-14 rounded-xl items-center justify-center mt-4 shadow-lg shadow-lime-500/20 active:bg-lime-600 z-50 ${loading ? 'opacity-70' : ''}`}
                                >
                                    <Text className="text-white font-bold text-lg tracking-wide">
                                        {loading ? 'Accessing Farm...' : 'Log In'}
                                    </Text>
                                </TouchableOpacity>
                            </View>

                            <View className="mt-8 flex-row justify-center items-center">
                                <Text className="text-gray-400">New around here? </Text>
                                <TouchableOpacity onPress={() => router.push('/auth/register')}>
                                    <Text className="text-lime-400 font-bold">Join Us</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                    </ScrollView>
                </KeyboardAvoidingView>
            </ImageBackground>
        </View>
    );
}
