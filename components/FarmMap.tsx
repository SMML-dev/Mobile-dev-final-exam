import React from 'react';
import { View } from 'react-native';
import MapView, { Polygon, Marker, MapPressEvent } from 'react-native-maps';

interface FarmMapProps {
    region: any;
    onRegionChangeComplete: (region: any) => void;
    onPress: (e: any) => void;
    coordinates: { latitude: number; longitude: number }[];
    drawing: boolean;
}

export default function FarmMap({ region, onRegionChangeComplete, onPress, coordinates, drawing }: FarmMapProps) {
    return (
        <MapView
            style={{ flex: 1 }}
            mapType="hybrid"
            showsUserLocation
            showsMyLocationButton
            showsCompass
            showsPointsOfInterest
            showsIndoors
            region={region}
            onRegionChangeComplete={onRegionChangeComplete}
            onPress={onPress}
        >
            {coordinates.length > 0 && (
                <Polygon
                    coordinates={coordinates}
                    strokeColor="#84cc16" // Lime-500
                    fillColor="rgba(132, 204, 22, 0.3)"
                    strokeWidth={2}
                />
            )}
            {drawing && coordinates.map((coord, index) => (
                <Marker
                    key={index}
                    coordinate={coord}
                    anchor={{ x: 0.5, y: 0.5 }}
                >
                    <View className="w-4 h-4 bg-white rounded-full border-2 border-lime-500" />
                </Marker>
            ))}
        </MapView>
    );
}
