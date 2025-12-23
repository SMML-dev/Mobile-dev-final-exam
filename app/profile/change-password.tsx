import { View, Text, TouchableOpacity, TextInput, Alert, ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { FontAwesome } from '@expo/vector-icons';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ChangePasswordScreen() {
    const router = useRouter();
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChangePassword = async () => {
        if (!currentPassword || !newPassword || !confirmPassword) {
            Alert.alert('Error', 'Please fill in all fields');
            return;
        }

        if (newPassword !== confirmPassword) {
            Alert.alert('Error', 'New passwords do not match');
            return;
        }

        if (newPassword.length < 6) {
            Alert.alert('Error', 'Password must be at least 6 characters');
            return;
        }

        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            Alert.alert('Success', 'Password updated successfully', [
                { text: 'OK', onPress: () => router.back() }
            ]);
        }, 1500);
    };

    return (
        <SafeAreaView className="flex-1 bg-slate-950" edges={['top', 'left', 'right']}>
            <Stack.Screen options={{ headerShown: false }} />
            <StatusBar style="light" />

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                className="flex-1"
            >
                <View className="px-6 pb-6 border-b border-white/10 flex-row items-center space-x-4 pt-4">
                    <TouchableOpacity onPress={() => router.back()} className="bg-white/10 p-3 rounded-full">
                        <FontAwesome name="arrow-left" size={20} color="white" />
                    </TouchableOpacity>
                    <Text className="text-white text-2xl font-bold">Change Password</Text>
                </View>

                <ScrollView className="flex-1 p-6" contentContainerStyle={{ paddingBottom: 100 }}>
                    <View className="space-y-6">
                        <View>
                            <Text className="text-gray-400 font-bold mb-2 uppercase text-xs tracking-wider">Current Password</Text>
                            <TextInput
                                value={currentPassword}
                                onChangeText={setCurrentPassword}
                                className="bg-white/5 border border-white/10 p-4 rounded-xl text-white font-semibold"
                                placeholderTextColor="#6b7280"
                                secureTextEntry
                                placeholder="••••••••"
                            />
                        </View>

                        <View>
                            <Text className="text-gray-400 font-bold mb-2 uppercase text-xs tracking-wider">New Password</Text>
                            <TextInput
                                value={newPassword}
                                onChangeText={setNewPassword}
                                className="bg-white/5 border border-white/10 p-4 rounded-xl text-white font-semibold"
                                placeholderTextColor="#6b7280"
                                secureTextEntry
                                placeholder="••••••••"
                            />
                        </View>

                        <View>
                            <Text className="text-gray-400 font-bold mb-2 uppercase text-xs tracking-wider">Confirm New Password</Text>
                            <TextInput
                                value={confirmPassword}
                                onChangeText={setConfirmPassword}
                                className="bg-white/5 border border-white/10 p-4 rounded-xl text-white font-semibold"
                                placeholderTextColor="#6b7280"
                                secureTextEntry
                                placeholder="••••••••"
                            />
                        </View>

                        <View className="bg-blue-500/10 p-4 rounded-xl border border-blue-500/20 flex-row items-center space-x-3 mt-2">
                            <FontAwesome name="info-circle" size={16} color="#3b82f6" />
                            <Text className="text-blue-400 text-xs flex-1">
                                Password must be at least 6 characters long and allow secure access to your farm data.
                            </Text>
                        </View>

                        <TouchableOpacity
                            onPress={handleChangePassword}
                            disabled={loading}
                            className="bg-blue-600 p-5 rounded-xl items-center flex-row justify-center space-x-2 mt-8 shadow-lg shadow-blue-600/20"
                        >
                            {loading ? (
                                <ActivityIndicator color="white" />
                            ) : (
                                <>
                                    <FontAwesome name="lock" size={20} color="white" />
                                    <Text className="text-white font-bold text-lg">Update Password</Text>
                                </>
                            )}
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}
