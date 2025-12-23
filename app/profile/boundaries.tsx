import { View, Text, TouchableOpacity, Alert, Dimensions, Platform } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { FontAwesome } from '@expo/vector-icons';
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import FarmMap from '../../components/FarmMap';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Location from 'expo-location';

// Helper to calculate area in Hectares (Shoelace formula approximation)
const calculateArea = (coords: { latitude: number; longitude: number }[]) => {
    if (coords.length < 3) return 0;
    const radius = 6378137; // Earth radius in meters
    let area = 0;
    for (let i = 0; i < coords.length; i++) {
        const j = (i + 1) % coords.length;
        const p1 = coords[i];
        const p2 = coords[j];
        // Convert to radians matches
        const x1 = (p1.longitude * Math.PI) / 180;
        const y1 = (p1.latitude * Math.PI) / 180;
        const x2 = (p2.longitude * Math.PI) / 180;
        const y2 = (p2.latitude * Math.PI) / 180;
        area += (x2 - x1) * (2 + Math.sin(y1) + Math.sin(y2));
    }
    area = (Math.abs(area) * radius * radius) / 2;
    return (area / 10000).toFixed(2); // Convert m² to Hectares
};

export default function BoundariesScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const [drawing, setDrawing] = useState(false);
    const [coordinates, setCoordinates] = useState<{ latitude: number; longitude: number }[]>([]);
    const [area, setArea] = useState('0.00');

    // Default region (Dakar, Senegal as placeholder)
    const [region, setRegion] = useState({
        latitude: 14.7167,
        longitude: -17.4677,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
    });

    useEffect(() => {
        loadBoundaries();
    }, []);

    const loadBoundaries = async () => {
        try {
            const saved = await AsyncStorage.getItem('farm_boundaries');
            if (saved) {
                const data = JSON.parse(saved);
                setCoordinates(data);
                setArea(calculateArea(data));
                if (data.length > 0) {
                    setRegion({
                        latitude: data[0].latitude,
                        longitude: data[0].longitude,
                        latitudeDelta: 0.005,
                        longitudeDelta: 0.005,
                    });
                    return; // Stop here if we have saved data
                }
            }

            // If no saved data, get user location
            const { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                Alert.alert('Permission denied', 'Allow location access to find your farm.');
                return;
            }

            const location = await Location.getCurrentPositionAsync({});
            setRegion({
                latitude: location.coords.latitude,
                longitude: location.coords.longitude,
                latitudeDelta: 0.005,
                longitudeDelta: 0.005,
            });

        } catch (e) {
            console.error(e);
        }
    };

    const handleMapPress = (e: any) => {
        if (!drawing) return;
        const newCoord = e.nativeEvent.coordinate;
        const newCoords = [...coordinates, newCoord];
        setCoordinates(newCoords);
        setArea(calculateArea(newCoords));
    };

    const undoLastPoint = () => {
        const newCoords = coordinates.slice(0, -1);
        setCoordinates(newCoords);
        setArea(calculateArea(newCoords));
    };

    const handleSave = async () => {
        try {
            await AsyncStorage.setItem('farm_boundaries', JSON.stringify(coordinates));
            setDrawing(false);
            Alert.alert('Saved', `New boundaries saved! Total Area: ${area} ha`);
        } catch (e) {
            Alert.alert('Error', 'Failed to save boundaries.');
        }
    };

    return (
        <View className="flex-1 bg-slate-950">
            <Stack.Screen options={{ headerShown: false }} />
            <StatusBar style="light" />

            {/* MAP LAYER */}
            <FarmMap
                region={region}
                onRegionChangeComplete={setRegion}
                onPress={handleMapPress}
                coordinates={coordinates}
                drawing={drawing}
            />

            {/* HEADER OVERLAY - Uses pointerEvents="box-none" to allow clicks through transparent areas */}
            {/* Added dynamic padding top based on safe area insets */}
            <View
                className="absolute top-0 left-0 right-0 px-6 pb-4 bg-gradient-to-b from-black/80 to-transparent"
                style={{ paddingTop: insets.top + 10 }}
                pointerEvents="box-none"
            >
                <View className="flex-row items-center space-x-4">
                    <TouchableOpacity
                        onPress={() => router.back()}
                        className="bg-black/60 p-3 rounded-full backdrop-blur-md border border-white/10"
                        activeOpacity={0.7}
                    >
                        <FontAwesome name="arrow-left" size={20} color="white" />
                    </TouchableOpacity>
                    <Text className="text-white text-2xl font-bold shadow-md">Farm Boundaries</Text>
                </View>
            </View>

            {/* CONTROLS OVERLAY - Positioned at bottom */}
            <View
                className="absolute bottom-10 left-6 right-6"
                pointerEvents="box-none"
            >
                <View className="bg-black/90 rounded-2xl p-4 backdrop-blur-md border border-white/10 shadow-xl">
                    <View className="flex-row items-center justify-between mb-4">
                        <View>
                            <Text className="text-gray-400 text-xs uppercase font-bold tracking-wider">Total Area</Text>
                            <Text className="text-lime-400 font-bold text-2xl">{area} <Text className="text-sm text-lime-400/70">ha</Text></Text>
                        </View>
                        {coordinates.length > 0 && (
                            <View className="bg-white/10 px-3 py-1 rounded-lg">
                                <Text className="text-white text-xs">{coordinates.length} points</Text>
                            </View>
                        )}
                    </View>

                    {!drawing ? (
                        <TouchableOpacity
                            onPress={() => setDrawing(true)}
                            className="bg-lime-500 py-3 rounded-xl flex-row items-center justify-center space-x-2 shadow-lg shadow-lime-500/20"
                        >
                            <FontAwesome name="pencil" size={16} color="black" />
                            <Text className="text-black font-bold text-lg">Edit Boundaries</Text>
                        </TouchableOpacity>
                    ) : (
                        <View className="flex-row space-x-3">
                            <TouchableOpacity
                                onPress={undoLastPoint}
                                className="w-12 items-center justify-center bg-white/20 rounded-xl"
                            >
                                <FontAwesome name="undo" size={16} color="white" />
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={() => {
                                    setDrawing(false);
                                    loadBoundaries(); // Revert
                                }}
                                className="flex-1 bg-red-500/20 py-3 rounded-xl items-center border border-red-500/30"
                            >
                                <Text className="text-red-400 font-bold">Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={handleSave}
                                className="flex-1 bg-lime-500 py-3 rounded-xl items-center shadow-lg shadow-lime-500/20"
                            >
                                <Text className="text-black font-bold">Save</Text>
                            </TouchableOpacity>
                        </View>
                    )}
                </View>
            </View>

            {/* INSTRUCTIONS */}
            {drawing && (
                <View
                    className="absolute top-32 left-0 right-0 items-center"
                    pointerEvents="none"
                >
                    <View className="bg-black/70 px-6 py-2 rounded-full border border-white/10 backdrop-blur-sm">
                        <Text className="text-white font-bold shadow-sm">Tap on map to add boundary points</Text>
                    </View>
                </View>
            )}
        </View>
    );
}
