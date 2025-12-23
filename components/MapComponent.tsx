import React from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import MapView, { Polygon, Marker, PROVIDER_DEFAULT } from 'react-native-maps';

interface MapComponentProps {
    location: any;
    coordinates: any[];
    onMapPress: (e: any) => void;
}

export default function MapComponent({ location, coordinates, onMapPress }: MapComponentProps) {
    if (!location) return null;

    return (
        <MapView
            style={styles.map}
            provider={PROVIDER_DEFAULT}
            initialRegion={{
                latitude: location.coords.latitude,
                longitude: location.coords.longitude,
                latitudeDelta: 0.005,
                longitudeDelta: 0.005,
            }}
            onPress={onMapPress}
            showsUserLocation
        >
            {coordinates.length > 0 && (
                <Polygon
                    coordinates={coordinates}
                    strokeColor="#15803d" // green-700
                    fillColor="rgba(21, 128, 61, 0.3)"
                    strokeWidth={2}
                />
            )}
            {coordinates.map((coord, index) => (
                <Marker key={index} coordinate={coord} anchor={{ x: 0.5, y: 0.5 }}>
                    <View className="w-4 h-4 bg-green-700 rounded-full border-2 border-white" />
                </Marker>
            ))}
        </MapView>
    );
}

const styles = StyleSheet.create({
    map: {
        width: Dimensions.get('window').width,
        height: Dimensions.get('window').height,
    },
});
