import { View, Text, TextInput, TouchableOpacity, Alert, KeyboardAvoidingView, Platform, ScrollView, ImageBackground } from 'react-native';
import { Stack, router } from 'expo-router';
import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { authService } from '../../services/auth';

export default function RegisterScreen() {
    const [fullName, setFullName] = useState('');
    const [farmName, setFarmName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleRegister = async () => {
        if (!fullName || !farmName || !email || !password) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        try {
            setLoading(true);
            await authService.register({ fullName, farmName, email, password });
            Alert.alert('Success', 'Account created! Please log in.', [
                { text: 'OK', onPress: () => router.replace('/auth/login') }
            ]);
        } catch (error: any) {
            Alert.alert('Registration Failed', error.response?.data?.message || 'Something went wrong');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View className="flex-1 bg-black">
            <Stack.Screen options={{ headerShown: false }} />
            <StatusBar style="light" />

            {/* Background Image */}
            <ImageBackground
                source={{ uri: 'https://images.unsplash.com/photo-1605000797499-9b8b1b2687d7?q=80&w=1000&auto=format&fit=crop' }} // Lush green field
                className="flex-1"
                resizeMode="cover"
            >
                {/* Dark Overlay - Block touches disabled */}
                <View className="absolute inset-0 bg-black/60" pointerEvents="none" />
                <View className="absolute inset-0" style={{ backgroundColor: 'rgba(0,0,0,0.7)' }} pointerEvents="none" />

                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    className="flex-1"
                >
                    <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center', padding: 24 }}>

                        <View className="bg-white/10 p-8 rounded-3xl border border-white/20 backdrop-blur-lg shadow-2xl relative z-50">
                            <View className="mb-8">
                                <Text className="text-lime-400 font-bold tracking-widest uppercase text-xs mb-2">New Farmer</Text>
                                <Text className="text-4xl font-bold text-white mb-2">Join the Field.</Text>
                                <Text className="text-gray-300 text-base">Start your digital farming legacy today.</Text>
                            </View>

                            <View className="space-y-5">
                                <View>
                                    <Text className="text-gray-300 mb-2 font-medium ml-1">Full Name</Text>
                                    <TextInput
                                        className="bg-black/30 border border-white/10 rounded-xl p-4 text-white text-lg placeholder-gray-500 focus:border-lime-500 transition-colors"
                                        placeholder="John Appleseed"
                                        placeholderTextColor="#6b7280"
                                        value={fullName}
                                        onChangeText={setFullName}
                                    />
                                </View>

                                <View>
                                    <Text className="text-gray-300 mb-2 font-medium ml-1">Farm Name</Text>
                                    <TextInput
                                        className="bg-black/30 border border-white/10 rounded-xl p-4 text-white text-lg placeholder-gray-500 focus:border-lime-500 transition-colors"
                                        placeholder="Sunny Side Farm"
                                        placeholderTextColor="#6b7280"
                                        value={farmName}
                                        onChangeText={setFarmName}
                                    />
                                </View>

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
                                    onPress={handleRegister}
                                    disabled={loading}
                                    className={`bg-lime-500 h-14 rounded-xl items-center justify-center mt-4 shadow-lg shadow-lime-500/20 active:bg-lime-600 z-50 ${loading ? 'opacity-70' : ''}`}
                                >
                                    <Text className="text-white font-bold text-lg tracking-wide">
                                        {loading ? 'Planting Seeds...' : 'Create Account'}
                                    </Text>
                                </TouchableOpacity>
                            </View>

                            <View className="mt-6 flex-row justify-center items-center">
                                <Text className="text-gray-400">Already have a farm? </Text>
                                <TouchableOpacity onPress={() => router.push('/auth/login')}>
                                    <Text className="text-lime-400 font-bold">Log In</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                    </ScrollView>
                </KeyboardAvoidingView>
            </ImageBackground>
        </View>
    );
}
