import { View, Text, TextInput, TouchableOpacity, Alert, ScrollView, ImageBackground, Dimensions, KeyboardAvoidingView, Platform } from 'react-native';
import { Stack, router } from 'expo-router';
import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { cropsService } from '../../../services/crops';

const { width, height } = Dimensions.get('window');

export default function AddCropScreen() {
    const [name, setName] = useState('');
    const [variety, setVariety] = useState('');
    const [loading, setLoading] = useState(false);

    // Default to today for planting date logic for now
    const [plantingDate] = useState(new Date());

    const handleSave = async () => {
        console.log('Plant Crop button pressed');
        if (!name) {
            Alert.alert('Missing Information', 'Please enter a crop name to continue.');
            return;
        }

        try {
            console.log('Sending crop data:', { name, variety, plantingDate });
            setLoading(true);
            const result = await cropsService.create({
                name,
                variety,
                plantingDate,
                status: 'planted'
            });
            console.log('Crop created:', result);
            Alert.alert('Success', 'Crop planted successfully!', [
                { text: 'View Crops', onPress: () => router.push('/(tabs)/crops') }
            ]);
        } catch (error: any) {
            console.error('Failed to plant crop:', error);
            const errorMessage = error.response?.data?.message || error.message || 'Unknown error';
            Alert.alert('Error', `Failed to add crop: ${errorMessage}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <View className="flex-1 bg-slate-950">
            <Stack.Screen options={{
                headerShown: false,
            }} />
            <StatusBar style="light" />

            {/* BACKGROUND IMAGE & GRADIENT */}
            <ImageBackground
                source={{ uri: 'https://images.unsplash.com/photo-1625246333195-58197bd47f26?q=80&w=1000&auto=format&fit=crop' }}
                className="absolute inset-0 w-full h-full"
                resizeMode="cover"
            >
                <LinearGradient
                    colors={['rgba(2, 6, 23, 0.7)', 'rgba(2, 6, 23, 0.95)']}
                    className="absolute inset-0"
                    start={{ x: 0.5, y: 0 }}
                    end={{ x: 0.5, y: 1 }}
                />
            </ImageBackground>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                className="flex-1"
            >
                <View className="flex-1">
                    <ScrollView
                        contentContainerStyle={{ flexGrow: 1, paddingBottom: 100 }}
                        showsVerticalScrollIndicator={false}
                        className="pt-24 px-6"
                    >
                        {/* HEADER TEXT */}
                        <View className="mb-10">
                            <View className="flex-row items-center space-x-2 mb-2 bg-lime-500/20 self-start px-3 py-1 rounded-full border border-lime-500/30">
                                <FontAwesome name="leaf" size={12} color="#a3e635" />
                                <Text className="text-lime-300 text-xs font-bold tracking-wider uppercase">New Planting</Text>
                            </View>
                            <Text className="text-4xl text-white font-light">
                                Plant a <Text className="font-bold text-lime-400">New Crop</Text>
                            </Text>
                            <Text className="text-gray-400 mt-2 text-base">
                                Track your crop's journey from seed to harvest.
                            </Text>
                        </View>

                        {/* GLASS FORM CONTAINER */}
                        <View className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-md shadow-2xl">

                            <View className="space-y-10">
                                {/* CROP NAME INPUT */}
                                <View>
                                    <Text className="text-gray-300 mb-4 font-medium text-sm uppercase tracking-wide ml-1">Crop Name</Text>
                                    <View className="flex-row items-center bg-white/10 border border-white/10 rounded-2xl px-4 h-14 focus:border-lime-500 transition-colors">
                                        <FontAwesome name="pagelines" size={18} color="#9ca3af" className="mr-3" />
                                        <TextInput
                                            className="flex-1 text-white text-lg placeholder:text-gray-500"
                                            placeholder="e.g. Millet, Groundnuts, Rice"
                                            placeholderTextColor="#6b7280"
                                            value={name}
                                            onChangeText={setName}
                                            selectionColor="#84cc16"
                                        />
                                    </View>
                                    {/* Crop Name Suggestions */}
                                    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mt-4 flex-row pl-1" contentContainerStyle={{ gap: 8 }}>
                                        {['Millet', 'Groundnuts', 'Rice', 'Cassava', 'Sorghum', 'Cowpeas', 'Maize'].map((crop) => (
                                            <TouchableOpacity
                                                key={crop}
                                                onPress={() => setName(crop)}
                                                className="bg-white/10 border border-white/10 px-4 py-2 rounded-full"
                                            >
                                                <Text className="text-gray-300 text-xs font-medium">{crop}</Text>
                                            </TouchableOpacity>
                                        ))}
                                    </ScrollView>
                                </View>

                                {/* VARIETY INPUT */}
                                <View>
                                    <Text className="text-gray-300 mb-4 font-medium text-sm uppercase tracking-wide ml-1">Variety (Optional)</Text>
                                    <View className="flex-row items-center bg-white/10 border border-white/10 rounded-2xl px-4 h-14 focus:border-lime-500 transition-colors">
                                        <FontAwesome name="tag" size={18} color="#9ca3af" className="mr-3" />
                                        <TextInput
                                            className="flex-1 text-white text-lg placeholder:text-gray-500"
                                            placeholder="e.g. Local, Improved, Traditional"
                                            placeholderTextColor="#6b7280"
                                            value={variety}
                                            onChangeText={setVariety}
                                            selectionColor="#84cc16"
                                        />
                                    </View>
                                    {/* Variety Suggestions */}
                                    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mt-4 flex-row pl-1" contentContainerStyle={{ gap: 8 }}>
                                        {['Local', 'Improved', 'Traditional', 'Hybrid', 'Early Season', 'Late Season'].map((v) => (
                                            <TouchableOpacity
                                                key={v}
                                                onPress={() => setVariety(v)}
                                                className="bg-white/10 border border-white/10 px-4 py-2 rounded-full"
                                            >
                                                <Text className="text-gray-300 text-xs font-medium">{v}</Text>
                                            </TouchableOpacity>
                                        ))}
                                    </ScrollView>
                                </View>

                                {/* PLANTING DATE (READ ONLY FOR NOW) */}
                                <View>
                                    <Text className="text-gray-300 mb-4 font-medium text-sm uppercase tracking-wide ml-1">Planting Date</Text>
                                    <View className="flex-row items-center bg-white/5 border border-white/5 rounded-2xl px-4 h-14 opacity-80">
                                        <FontAwesome name="calendar" size={18} color="#9ca3af" className="mr-3" />
                                        <Text className="text-gray-400 text-lg">
                                            {plantingDate.toLocaleDateString('en-US', { weekday: 'short', month: 'long', day: 'numeric' })} (Today)
                                        </Text>
                                    </View>
                                </View>
                            </View>

                        </View>

                        <Text className="text-center text-gray-600 text-xs mt-8 mb-24">
                            Roots & Wings • Farm Management
                        </Text>

                    </ScrollView>

                    {/* STICKY FOOTER BUTTON */}
                    <View className="absolute bottom-6 left-6 right-6">
                        <TouchableOpacity
                            onPress={handleSave}
                            disabled={loading}
                            className={`bg-lime-500 h-16 rounded-2xl items-center justify-center shadow-xl shadow-lime-900/40 active:scale-95 transition-transform ${loading ? 'opacity-70' : ''}`}
                        >
                            {loading ? (
                                <Text className="text-white font-bold text-lg">Planting...</Text>
                            ) : (
                                <View className="flex-row items-center space-x-2">
                                    <FontAwesome name="check" size={20} color="white" />
                                    <Text className="text-white font-bold text-lg tracking-wide">PLANT CROP</Text>
                                </View>
                            )}
                        </TouchableOpacity>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </View>
    );
}
