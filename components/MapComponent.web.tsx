import React, { Suspense } from 'react';
import { View, Text, ActivityIndicator } from 'react-native';

// Lazy load the actual map component which imports Leaflet
const MainMap = React.lazy(() => import('./MainMap.web'));

export default function MapComponent(props: any) {
    // Ensure we are client-side before attempting to render the map
    // although React.lazy + Suspense handles the import, checking window can be an extra safety
    // but usually unnecessary if the component handles it.

    return (
        <Suspense fallback={
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color="#15803d" />
                <Text style={{ marginTop: 10, color: '#15803d' }}>Loading Map...</Text>
            </View>
        }>
            <MainMap {...props} />
        </Suspense>
    );
}
