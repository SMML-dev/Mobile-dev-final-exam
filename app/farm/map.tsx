import { View, Text, TouchableOpacity, Alert, StyleSheet, Dimensions } from 'react-native';
import { Stack, router } from 'expo-router';
import { useState, useEffect } from 'react';
import * as Location from 'expo-location';
import { StatusBar } from 'expo-status-bar';
import { farmsService } from '../../services/farms';
import MapComponent from '../../components/MapComponent';

export default function FarmMapScreen() {
    const [location, setLocation] = useState<Location.LocationObject | null>(null);
    const [coordinates, setCoordinates] = useState<any[]>([]);
    const [drawing, setDrawing] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        (async () => {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                Alert.alert('Permission to access location was denied');
                return;
            }

            let location = await Location.getCurrentPositionAsync({});
            setLocation(location);
        })();
    }, []);

    const handleMapPress = (e: any) => {
        if (!drawing) return;
        // On native, e.nativeEvent.coordinate is the point.
        // Ensure the event object structure is consistent if we ever add web map support.
        // For now, MapComponent (Native) passes the event from MapView directly.
        const newCoordinate = e.nativeEvent?.coordinate || e.coordinate;
        if (newCoordinate) {
            setCoordinates([...coordinates, newCoordinate]);
        }
    };

    const handleSave = async () => {
        if (coordinates.length < 3) {
            Alert.alert('Invalid Boundary', 'Please mark at least 3 points to define your farm.');
            return;
        }

        try {
            setLoading(true);
            // Convert to GeoJSON format: [[[lon, lat], ...]] (closed loop)
            const geoJsonCoordinates = coordinates.map(c => [c.longitude, c.latitude]);
            // Close the loop
            geoJsonCoordinates.push(geoJsonCoordinates[0]);

            await farmsService.create({
                name: 'My New Farm', // TODO: Ask for name
                location: {
                    type: 'Polygon',
                    coordinates: [geoJsonCoordinates]
                }
            });

            Alert.alert('Success', 'Farm boundary saved!', [
                { text: 'OK', onPress: () => router.replace('/(tabs)') }
            ]);
        } catch (error: any) {
            Alert.alert('Error', 'Failed to save farm boundary.');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const undoLastPoint = () => {
        setCoordinates(coordinates.slice(0, -1));
    };

    return (
        <View className="flex-1 bg-white">
            <Stack.Screen options={{ title: 'Draw Boundaries', headerBackTitle: 'Back' }} />
            <StatusBar style="dark" />

            {location ? (
                <MapComponent
                    location={location}
                    coordinates={coordinates}
                    onMapPress={handleMapPress}
                />
            ) : (
                <View className="flex-1 justify-center items-center">
                    <Text>Loading Map...</Text>
                </View>
            )}

            {/* Controls Overlay */}
            <View className="absolute bottom-10 left-5 right-5 space-y-4">
                {!drawing ? (
                    <TouchableOpacity
                        onPress={() => setDrawing(true)}
                        className="bg-green-700 p-4 rounded-xl items-center shadow-lg"
                    >
                        <Text className="text-white font-bold text-lg">Start Drawing</Text>
                    </TouchableOpacity>
                ) : (
                    <View className="flex-row space-x-4 bg-white/90 p-4 rounded-2xl shadow-xl justify-between items-center">

                        <View className="flex-1">
                            <Text className="font-bold text-gray-800">Points: {coordinates.length}</Text>
                            <Text className="text-xs text-gray-500">Tap map to add points</Text>
                        </View>

                        <View className="flex-row gap-2">
                            <TouchableOpacity
                                onPress={undoLastPoint}
                                className="p-3 bg-gray-200 rounded-lg"
                            >
                                <Text className="font-bold text-gray-700">Undo</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                onPress={handleSave}
                                className="p-3 bg-green-700 rounded-lg"
                            >
                                <Text className="font-bold text-white max-w-[80px] text-center" numberOfLines={1}>Save</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    // Styles moved to component or unused
});
