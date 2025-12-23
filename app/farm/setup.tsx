import { View, Text, TouchableOpacity } from 'react-native';
import { Stack, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function FarmSetupScreen() {
    return (
        <View className="flex-1 bg-white p-8 justify-between">
            <StatusBar style="dark" />
            <Stack.Screen options={{ title: 'Setup Farm', headerBackVisible: false }} />

            <View className="flex-1 justify-center items-center">
                <View className="bg-green-100 p-8 rounded-full mb-8">
                    <Text className="text-6xl">🚜</Text>
                </View>
                <Text className="text-3xl font-bold text-green-900 text-center mb-4">
                    Map Your Farm
                </Text>
                <Text className="text-gray-500 text-center text-lg leading-8">
                    To help you manage your crops better, we need to know where your farm is located. Draw the boundaries of your farm on the map.
                </Text>
            </View>

            <TouchableOpacity
                onPress={() => router.push('/farm/map')}
                className="bg-green-700 p-5 rounded-2xl items-center shadow-lg shadow-green-200 mb-8"
            >
                <Text className="text-white font-bold text-xl">Start Drawing</Text>
            </TouchableOpacity>
        </View>
    );
}
