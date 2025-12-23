import { View, Text, FlatList, TouchableOpacity, RefreshControl, ImageBackground, Dimensions, ScrollView, Modal, Image, Alert } from 'react-native';
import { Link, Stack, router } from 'expo-router';
import { useEffect, useState, useRef } from 'react';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { activitiesService } from '../../../services/activities';
import ActivityCard from '../../../components/ActivityCard';

const { width, height } = Dimensions.get('window');

export default function JournalScreen() {
    const [activities, setActivities] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);
    const [viewerContext, setViewerContext] = useState<{ activityId: string, photos: string[] } | null>(null);
    const [viewerIndex, setViewerIndex] = useState(0);

    const fetchActivities = async () => {
        try {
            setLoading(true);
            const data = await activitiesService.getAll();
            setActivities(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleDeletePhoto = async () => {
        if (!viewerContext) return;

        Alert.alert('Delete Photo', 'Are you sure you want to delete this photo?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete',
                style: 'destructive',
                onPress: async () => {
                    try {
                        const { activityId, photos } = viewerContext;
                        // Optimistic update locally
                        const newPhotos = [...photos];
                        newPhotos.splice(viewerIndex, 1);

                        // Close if empty
                        if (newPhotos.length === 0) {
                            setViewerContext(null);
                        } else {
                            // Update context to reflect removal
                            setViewerContext({ ...viewerContext, photos: newPhotos });
                            // Adjust index if needed
                            if (viewerIndex >= newPhotos.length) {
                                setViewerIndex(Math.max(0, newPhotos.length - 1));
                            }
                        }

                        // Call backend
                        await activitiesService.deletePhoto(activityId, viewerIndex);

                        // Refresh main list to update thumbnails
                        fetchActivities();

                    } catch (error) {
                        console.error('Failed to delete photo:', error);
                        Alert.alert('Error', 'Failed to delete photo');
                        // Re-fetch to restore state if failed
                        fetchActivities();
                    }
                }
            }
        ]);
    };

    const handleScroll = (event: any) => {
        const slideSize = event.nativeEvent.layoutMeasurement.width;
        const index = event.nativeEvent.contentOffset.x / slideSize;
        const roundIndex = Math.round(index);
        setViewerIndex(roundIndex);
    };

    useEffect(() => {
        fetchActivities();
    }, []);

    return (
        <View className="flex-1 bg-slate-950">
            <Stack.Screen options={{
                headerShown: false,
                headerTransparent: true,
                headerTintColor: 'white',
                headerTitle: '',
                headerBackTitleVisible: false
            }} />
            <StatusBar style="light" />

            {/* BACKGROUND IMAGE & GRADIENT */}
            <ImageBackground
                source={{ uri: 'https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?q=80&w=2670&auto=format&fit=crop' }} // Journal/Notebook theme
                className="absolute inset-0 w-full h-full"
                resizeMode="cover"
            >
                <LinearGradient
                    colors={['rgba(0,0,0,0.7)', 'rgba(0,0,0,0.9)']}
                    style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }}
                />
            </ImageBackground>

            <View className="flex-1 pt-24 px-4">
                {/* HEADER */}
                <View className="mb-6 px-2">
                    <View className="flex-row items-center justify-between">
                        <View>
                            <View className="flex-row items-center space-x-2 mb-2 bg-blue-500/20 self-start px-3 py-1 rounded-full border border-blue-500/30">
                                <FontAwesome name="book" size={12} color="#60a5fa" />
                                <Text className="text-blue-300 text-xs font-bold tracking-wider uppercase ml-2">Farm Log</Text>
                            </View>
                            <Text className="text-4xl text-white font-light">
                                Daily <Text className="font-bold text-blue-400">Journal</Text>
                            </Text>
                        </View>

                        <TouchableOpacity
                            onPress={() => router.push('/(tabs)/journal/add')}
                            className="bg-blue-500 p-3 rounded-full shadow-lg shadow-blue-500/30 active:scale-95 transition-transform"
                        >
                            <FontAwesome name="plus" size={20} color="white" />
                        </TouchableOpacity>
                    </View>
                    <Text className="text-gray-400 mt-2 text-sm bg-black/20 p-2 rounded-lg self-start overflow-hidden backdrop-blur-sm">
                        Record observations, weather, and daily operational notes.
                    </Text>
                </View>

                {/* CONTENT */}
                {activities.length === 0 && !loading ? (
                    <View className="flex-1 justify-center items-center pb-20">
                        <View className="w-24 h-24 bg-black/40 rounded-full items-center justify-center mb-6 border border-white/10 backdrop-blur-md">
                            <FontAwesome name="pencil" size={40} color="#60a5fa" />
                        </View>
                        <Text className="text-white text-2xl font-bold mb-2 text-center">Your journal is empty</Text>
                        <Text className="text-gray-400 text-center mb-8 max-w-xs leading-6">
                            Start documenting your farm's journey today. Regular logs help improve yields over time.
                        </Text>

                        <TouchableOpacity
                            onPress={() => router.push('/(tabs)/journal/add')}
                            className="bg-blue-500 px-8 py-4 rounded-full shadow-2xl shadow-blue-900/50 active:scale-95 transition-transform border border-blue-400"
                        >
                            <Text className="text-white font-bold tracking-widest text-sm uppercase">Write First Entry</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <FlatList
                        data={activities}
                        keyExtractor={(item) => item._id}
                        renderItem={({ item }) => (
                            <View className="mb-4">
                                <ActivityCard
                                    activity={item}
                                    onPhotosPress={(photos) => {
                                        setViewerContext({ activityId: item._id, photos });
                                        setViewerIndex(0);
                                    }}
                                />
                            </View>
                        )}
                        contentContainerStyle={{ paddingBottom: 100 }}
                        showsVerticalScrollIndicator={false}
                        refreshControl={<RefreshControl refreshing={loading} onRefresh={fetchActivities} tintColor="#fff" />}
                    />
                )}
            </View>

            {/* PHOTO GALLERY MODAL */}
            <Modal visible={viewerContext !== null} transparent={true} animationType="fade">
                <View className="flex-1 bg-black/95">
                    {/* CLOSE BUTTON */}
                    <TouchableOpacity
                        onPress={() => setViewerContext(null)}
                        className="absolute top-12 right-6 z-50 bg-white/10 p-2 rounded-full border border-white/20"
                    >
                        <FontAwesome name="times" size={24} color="white" />
                    </TouchableOpacity>

                    {/* DELETE BUTTON */}
                    <TouchableOpacity
                        onPress={handleDeletePhoto}
                        className="absolute top-12 left-6 z-50 bg-red-500/20 p-2 rounded-full border border-red-500/40"
                    >
                        <FontAwesome name="trash" size={20} color="#ef4444" />
                    </TouchableOpacity>

                    <FlatList
                        data={viewerContext?.photos || []}
                        horizontal
                        pagingEnabled
                        showsHorizontalScrollIndicator={false}
                        onMomentumScrollEnd={handleScroll}
                        keyExtractor={(_, i) => i.toString()}
                        renderItem={({ item }) => (
                            <View style={{ width: width, height: height, justifyContent: 'center', alignItems: 'center' }}>
                                <Image
                                    source={{ uri: item }}
                                    style={{ width: width, height: height * 0.8 }}
                                    resizeMode="contain"
                                />
                                {viewerContext && viewerContext.photos.length > 1 && (
                                    <View className="absolute bottom-12 bg-black/40 px-3 py-1 rounded-full border border-white/10">
                                        <Text className="text-white text-xs font-bold">
                                            {viewerIndex + 1} / {viewerContext.photos.length}
                                        </Text>
                                    </View>
                                )}
                            </View>
                        )}
                    />
                </View>
            </Modal>
        </View>
    );
}
