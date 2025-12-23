import * as ImagePicker from 'expo-image-picker';
import { View, Text, TextInput, TouchableOpacity, Alert, ScrollView, Image, ImageBackground, Dimensions, KeyboardAvoidingView, Platform, Modal } from 'react-native';
import { Stack, router } from 'expo-router';
import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome } from '@expo/vector-icons';
import { activitiesService } from '../../../services/activities';

const { width } = Dimensions.get('window');

export default function AddActivityScreen() {
    const [content, setContent] = useState('');
    const [type, setType] = useState('note');
    const [images, setImages] = useState<{ uri: string; base64?: string | null }[]>([]);
    const [loading, setLoading] = useState(false);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    const pickImage = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: false,
            quality: 0.8,
            base64: true, // Request base64
            allowsMultipleSelection: true
        });

        if (!result.canceled) {
            const newAssets = result.assets.map(asset => ({
                uri: asset.uri,
                base64: asset.base64
            }));
            setImages(prev => [...prev, ...newAssets]);
        }
    };

    const handleSave = async () => {
        if (!content && images.length === 0) {
            Alert.alert('Missing Content', 'Please write something before saving your entry.');
            return;
        }

        try {
            setLoading(true);

            // Format photos with data prefix for immediate use
            const formattedPhotos = images.map(img =>
                img.base64 ? `data:image/jpeg;base64,${img.base64}` : img.uri
            );

            await activitiesService.create({
                content,
                type,
                date: new Date(),
                photos: formattedPhotos // Send as 'photos' to match backend schema, with base64 data
            });
            Alert.alert('Success', 'Journal entry saved!', [
                { text: 'View Journal', onPress: () => router.push('/(tabs)/journal') }
            ]);
        } catch (error: any) {
            console.error('Failed to save activity:', error);
            const errorMessage = error.response?.data?.message || error.message || 'Unknown error';
            Alert.alert('Error', `Failed to save entry: ${errorMessage}`);
        } finally {
            setLoading(false);
        }
    };

    const types = [
        { id: 'note', label: 'Note', icon: 'sticky-note-o', color: '#fbbf24' },
        { id: 'observation', label: 'Observation', icon: 'eye', color: '#c084fc' },
        { id: 'irrigation', label: 'Irrigation', icon: 'tint', color: '#60a5fa' },
        { id: 'harvest', label: 'Harvest', icon: 'leaf', color: '#a3e635' },
    ];

    const getTypeColor = (tId: string) => {
        const t = types.find(type => type.id === tId);
        return t ? t.color : '#9ca3af';
    };

    return (
        <View className="flex-1 bg-slate-950">
            <Stack.Screen options={{
                headerShown: true,
                headerTransparent: true,
                headerTintColor: 'white',
                headerTitle: '',
                headerBackTitleVisible: false
            }} />
            <StatusBar style="light" />

            <ImageBackground
                source={{ uri: 'https://images.unsplash.com/photo-1471115853179-bb1d604434e0?q=80&w=2592&auto=format&fit=crop' }}
                className="absolute inset-0 w-full h-full"
                resizeMode="cover"
            >
                <LinearGradient
                    colors={['rgba(0,0,0,0.7)', 'rgba(0,0,0,0.9)']}
                    style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }}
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
                            <View className="flex-row items-center mb-2 bg-blue-500/20 self-start px-3 py-1 rounded-full border border-blue-500/30">
                                <FontAwesome name="pencil" size={12} color="#60a5fa" />
                                <Text className="text-blue-300 text-xs font-bold tracking-wider uppercase ml-2">New Entry</Text>
                            </View>
                            <Text className="text-4xl text-white font-light">
                                Write in <Text className="font-bold text-blue-400">Journal</Text>
                            </Text>
                            <Text className="text-gray-300 mt-2 text-base font-medium">
                                Capture a moment, observation, or task result.
                            </Text>
                        </View>

                        {/* GLASS FORM CONTAINER */}
                        <View className="bg-black/40 border border-white/10 rounded-3xl p-6 backdrop-blur-md shadow-2xl">

                            <View className="space-y-8">
                                {/* TYPE SELECTOR */}
                                <View>
                                    <Text className="text-gray-200 mb-3 font-bold text-sm uppercase tracking-wide ml-1">Entry Type</Text>
                                    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row" contentContainerStyle={{ gap: 10 }}>
                                        {types.map(t => {
                                            const isSelected = type === t.id;
                                            return (
                                                <TouchableOpacity
                                                    key={t.id}
                                                    onPress={() => setType(t.id)}
                                                    style={{ borderColor: isSelected ? t.color : 'rgba(255,255,255,0.2)' }}
                                                    className={`px-4 py-3 rounded-xl border flex-row items-center transition-all ${isSelected ? 'bg-white/10' : 'bg-black/40'}`}
                                                >
                                                    <FontAwesome name={t.icon as any} size={14} color={isSelected ? t.color : '#d1d5db'} />
                                                    <Text className={`font-bold text-sm ml-2 ${isSelected ? 'text-white' : 'text-gray-400'}`}>
                                                        {t.label}
                                                    </Text>
                                                </TouchableOpacity>
                                            );
                                        })}
                                    </ScrollView>
                                </View>

                                {/* CONTENT INPUT */}
                                <View>
                                    <Text className="text-gray-200 mb-2 font-bold text-sm uppercase tracking-wide ml-1">Notes</Text>
                                    <View
                                        style={{ borderColor: getTypeColor(type) }}
                                        className="bg-black/40 border rounded-2xl p-4 h-48 focus:bg-black/60 transition-colors"
                                    >
                                        <TextInput
                                            className="flex-1 text-white text-lg font-medium placeholder:text-gray-400 leading-6"
                                            placeholder="What happened today on the farm?"
                                            placeholderTextColor="#9ca3af"
                                            value={content}
                                            onChangeText={setContent}
                                            multiline
                                            textAlignVertical="top"
                                            selectionColor={getTypeColor(type)}
                                        />
                                    </View>
                                </View>

                                {/* PHOTO UPLOAD */}
                                {/* PHOTO UPLOAD */}
                                <View className="mt-12">
                                    <View>
                                        <Text className="text-gray-200 mb-3 font-bold text-sm uppercase tracking-wide ml-1">Photos</Text>

                                        {images.length > 0 ? (
                                            <ScrollView horizontal className="mb-4" showsHorizontalScrollIndicator={false}>
                                                {images.map((item, index) => (
                                                    <View key={index} className="mr-4 relative shadow-lg">
                                                        <TouchableOpacity onPress={() => setSelectedImage(item.uri)} activeOpacity={0.9}>
                                                            <Image source={{ uri: item.uri }} className="w-72 h-64 rounded-2xl bg-black/50" resizeMode="cover" />
                                                        </TouchableOpacity>
                                                        <TouchableOpacity
                                                            onPress={() => setImages(prev => prev.filter((_, i) => i !== index))}
                                                            className="absolute top-2 right-2 bg-red-500 rounded-full w-8 h-8 items-center justify-center border-2 border-white shadow-md z-10"
                                                        >
                                                            <FontAwesome name="times" size={14} color="white" />
                                                        </TouchableOpacity>
                                                    </View>
                                                ))}

                                                {/* Add More Button (as last item in scroll) */}
                                                <TouchableOpacity
                                                    onPress={pickImage}
                                                    className="w-24 h-64 bg-white/5 border border-dashed border-white/20 rounded-2xl items-center justify-center active:bg-white/10"
                                                >
                                                    <FontAwesome name="plus" size={24} color="white" />
                                                    <Text className="text-white text-xs font-bold mt-2">Add</Text>
                                                </TouchableOpacity>
                                            </ScrollView>
                                        ) : (
                                            <TouchableOpacity
                                                onPress={pickImage}
                                                className="w-full h-64 bg-black/40 border border-dashed border-white/40 rounded-3xl items-center justify-center active:bg-white/10 group overflow-hidden relative"
                                            >
                                                <View className="items-center z-10">
                                                    <View className="w-16 h-16 rounded-full bg-white/10 items-center justify-center mb-4 border border-white/20 shadow-lg">
                                                        <FontAwesome name="camera" size={28} color="#fff" />
                                                    </View>
                                                    <Text className="text-white font-bold text-sm uppercase tracking-wider">Tap to Add Photos</Text>
                                                    <Text className="text-gray-400 text-xs mt-1">Full resolution uploads</Text>
                                                </View>

                                                {/* Subtle grid pattern background */}
                                                <View className="absolute inset-0 opacity-10 flex-row flex-wrap">
                                                    {[...Array(20)].map((_, i) => (
                                                        <View key={i} className="w-1/4 h-16 border border-white/20" />
                                                    ))}
                                                </View>
                                            </TouchableOpacity>
                                        )}
                                    </View>
                                </View>

                            </View>

                        </View>

                        <Text className="text-center text-gray-600 text-xs mt-8 mb-24">
                            Roots & Wings • Daily Log
                        </Text>

                    </ScrollView>

                    {/* STICKY FOOTER BUTTON */}
                    <View className="absolute bottom-6 left-6 right-6">
                        <TouchableOpacity
                            onPress={handleSave}
                            disabled={loading}
                            style={{ backgroundColor: getTypeColor(type) }}
                            className={`h-16 rounded-2xl items-center justify-center shadow-xl shadow-black/40 active:scale-95 transition-transform ${loading ? 'opacity-70' : ''}`}
                        >
                            {loading ? (
                                <View className="flex-row items-center">
                                    <Text className="text-white font-bold text-lg">Saving...</Text>
                                </View>
                            ) : (
                                <View className="flex-row items-center">
                                    <FontAwesome name="save" size={20} color="white" />
                                    <Text className="text-white font-bold text-lg tracking-wide ml-2">SAVE ENTRY</Text>
                                </View>
                            )}
                        </TouchableOpacity>
                    </View>
                </View>
            </KeyboardAvoidingView>

            {/* FULL SCREEN IMAGE MODAL */}
            <Modal visible={!!selectedImage} transparent={true} animationType="fade">
                <View className="flex-1 bg-black/95 justify-center items-center">
                    <TouchableOpacity
                        onPress={() => setSelectedImage(null)}
                        className="absolute top-12 right-6 z-50 bg-white/10 p-2 rounded-full border border-white/20"
                    >
                        <FontAwesome name="times" size={24} color="white" />
                    </TouchableOpacity>

                    {selectedImage && (
                        <Image
                            source={{ uri: selectedImage }}
                            className="w-full h-full"
                            resizeMode="contain"
                        />
                    )}
                </View>
            </Modal>
        </View>
    );
}
