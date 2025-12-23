import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { MapContainer, TileLayer, Polygon, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';

// Fix for default marker icon in Webpack/Expo environments
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

interface MapComponentProps {
    location: any;
    coordinates: any[];
    onMapPress: (e: any) => void;
}

function MapEvents({ onPress }: { onPress: (e: any) => void }) {
    useMapEvents({
        click(e) {
            // Synthesize the event structure expected by the parent component
            onPress({
                coordinate: {
                    latitude: e.latlng.lat,
                    longitude: e.latlng.lng
                }
            });
        },
    });
    return null;
}

export default function MapComponent({ location, coordinates, onMapPress }: MapComponentProps) {
    if (!location) return null;

    // Center map on user location
    const position: [number, number] = [location.coords.latitude, location.coords.longitude];

    // Convert coordinates prop (array of objects with lat/long) to Leaflet format ([lat, long])
    const polygonPositions = coordinates.map(c => [c.latitude, c.longitude] as [number, number]);

    return (
        <View style={styles.container}>
            <MapContainer center={position} zoom={15} style={{ height: '100%', width: '100%' }}>
                <TileLayer
                    itemID="mapbox/streets-v11"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                <MapEvents onPress={onMapPress} />

                {coordinates.length > 0 && (
                    <Polygon
                        positions={polygonPositions}
                        pathOptions={{ color: '#15803d', fillColor: 'rgba(21, 128, 61, 0.3)', fillOpacity: 0.3 }}
                    />
                )}

                {coordinates.map((coord, index) => (
                    <Marker key={index} position={[coord.latitude, coord.longitude]} />
                ))}
            </MapContainer>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        // Ensure the container takes full height on web
        height: '100vh',
        width: '100%',
    },
});
