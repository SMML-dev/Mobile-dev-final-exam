import { View, Text, TouchableOpacity, Alert, ImageBackground, Dimensions, StyleSheet } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Stack, router } from 'expo-router';
import { useState, useRef } from 'react';
import { StatusBar } from 'expo-status-bar';
import { FontAwesome } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { scannerService } from '../../services/scanner';

const { width, height } = Dimensions.get('window');

export default function ScannerScreen() {
    const [permission, requestPermission] = useCameraPermissions();
    const [isScanning, setIsScanning] = useState(false);
    const [scanResult, setScanResult] = useState<any>(null);
    const cameraRef = useRef<any>(null);

    if (!permission) {
        return (
            <View className="flex-1 bg-slate-950 items-center justify-center">
                <Text className="text-white">Requesting camera permission...</Text>
            </View>
        );
    }

    if (!permission.granted) {
        return (
            <View className="flex-1 bg-slate-950 items-center justify-center px-8">
                <Stack.Screen options={{ headerShown: false }} />
                <FontAwesome name="camera" size={80} color="#84cc16" style={{ marginBottom: 20 }} />
                <Text className="text-white text-2xl font-bold mb-4 text-center">Camera Access Required</Text>
                <Text className="text-gray-400 text-center mb-8">
                    We need access to your camera to scan plants and detect pests or diseases.
                </Text>
                <TouchableOpacity onPress={requestPermission} className="bg-lime-500 px-8 py-4 rounded-full">
                    <Text className="text-white font-bold text-lg">Grant Permission</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const takePicture = async () => {
        if (!cameraRef.current) return;

        try {
            setIsScanning(true);
            const photo = await cameraRef.current.takePictureAsync();

            // Call the shared scanner service (which has the rich mock DB)
            const result = await scannerService.analyze(photo.uri);

            setScanResult(result);
            setIsScanning(false);
        } catch (error) {
            console.error('Error analyzing image:', error);
            Alert.alert('Error', 'Failed to analyze image. Please try again.');
            setIsScanning(false);
        }
    };

    const resetScanner = () => {
        setScanResult(null);
    };

    if (scanResult) {
        return (
            <View className="flex-1 bg-black">
                <Stack.Screen options={{ headerShown: false }} />
                <StatusBar style="light" />

                <ImageBackground
                    source={{ uri: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?q=80&w=2670&auto=format&fit=crop' }}
                    className="absolute inset-0 w-full h-full"
                    imageStyle={{ opacity: 0.1 }}
                    resizeMode="cover"
                >
                    {/* Extra Dark Overlay for Readability */}
                    <View className="absolute inset-0 bg-black/80" />
                    <LinearGradient
                        colors={['transparent', 'rgba(0, 0, 0, 0.9)']}
                        style={StyleSheet.absoluteFill}
                    />
                </ImageBackground>

                <View className="flex-1 pt-16 px-6">
                    {/* Header */}
                    <View className="flex-row justify-between items-center mb-8">
                        <TouchableOpacity
                            onPress={() => router.back()}
                            className="bg-white/10 p-3 rounded-full border border-white/20"
                        >
                            <FontAwesome name="arrow-left" size={20} color="white" />
                        </TouchableOpacity>
                        <View className="flex-row items-center space-x-2 bg-purple-500/20 px-4 py-2 rounded-full border border-purple-500/30">
                            <FontAwesome name="check-circle" size={16} color="#a855f7" />
                            <Text className="text-purple-300 text-sm font-bold uppercase tracking-wide">Scan Complete</Text>
                        </View>
                        <TouchableOpacity
                            onPress={resetScanner}
                            className="bg-white/10 p-3 rounded-full border border-white/20"
                        >
                            <FontAwesome name="refresh" size={20} color="white" />
                        </TouchableOpacity>
                    </View>

                    {/* Results */}
                    <View className="flex-1">
                        {/* Status Badge */}
                        <View className={`self-start px-4 py-2 rounded-full mb-6 ${scanResult.status === 'healthy' ? 'bg-green-500/20 border border-green-500/40' :
                            scanResult.status === 'warning' ? 'bg-amber-500/20 border border-amber-500/40' :
                                'bg-red-500/20 border border-red-500/40'
                            }`}>
                            <Text className={`font-bold uppercase tracking-wide ${scanResult.status === 'healthy' ? 'text-green-400' :
                                scanResult.status === 'warning' ? 'text-amber-400' :
                                    'text-red-400'
                                }`}>
                                {scanResult.status === 'healthy' ? '✓ Healthy' :
                                    scanResult.status === 'warning' ? '⚠ Warning' :
                                        '✗ Disease Detected'}
                            </Text>
                        </View>

                        {/* Main Result */}
                        <Text className="text-white text-4xl font-bold mb-4">{scanResult.plant}</Text>
                        <Text className="text-gray-200 text-lg mb-8">{scanResult.condition}</Text>

                        {/* Confidence Score */}
                        <View className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-6">
                            <View className="flex-row justify-between items-center mb-3">
                                <Text className="text-gray-300 text-sm uppercase tracking-wide">Confidence</Text>
                                <Text className="text-white font-bold text-lg">{scanResult.confidence}%</Text>
                            </View>
                            <View className="bg-white/10 h-2 rounded-full overflow-hidden">
                                <View
                                    style={{ width: `${scanResult.confidence}%` }}
                                    className={`h-full rounded-full ${scanResult.status === 'healthy' ? 'bg-green-500' :
                                        scanResult.status === 'warning' ? 'bg-amber-500' :
                                            'bg-red-500'
                                        }`}
                                />
                            </View>
                        </View>

                        {/* Recommendations */}
                        <Text className="text-white text-xl font-bold mb-4">Recommendations</Text>
                        <View className="space-y-3 mb-8">
                            {scanResult.recommendations.map((rec: string, index: number) => (
                                <View key={index} className="bg-white/5 border border-white/10 rounded-xl p-4 flex-row items-start space-x-3">
                                    <View className="bg-lime-500/20 w-8 h-8 rounded-full items-center justify-center">
                                        <Text className="text-lime-400 font-bold">{index + 1}</Text>
                                    </View>
                                    <Text className="text-gray-300 flex-1 leading-6">{rec}</Text>
                                </View>
                            ))}
                        </View>

                        {/* Action Buttons */}
                        <View className="space-y-3">
                            <TouchableOpacity
                                onPress={resetScanner}
                                className="bg-lime-500 rounded-2xl p-5 items-center"
                            >
                                <Text className="text-white font-bold text-lg">Scan Another Plant</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={() => router.back()}
                                className="bg-white/10 border border-white/20 rounded-2xl p-5 items-center"
                            >
                                <Text className="text-white font-bold text-lg">Back to Dashboard</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Stack.Screen options={{ headerShown: false }} />
            <StatusBar style="light" />

            {/* Camera View - NO CHILDREN */}
            <CameraView ref={cameraRef} style={styles.camera} facing="back" />

            {/* Top Overlay - Absolute Positioning */}
            <View style={styles.topOverlay} pointerEvents="box-none">
                <LinearGradient
                    colors={['rgba(0, 0, 0, 0.7)', 'transparent']}
                    style={styles.gradientTop}
                >
                    <View className="flex-row justify-between items-center pt-16 px-6">
                        <TouchableOpacity
                            onPress={() => router.back()}
                            className="bg-black/60 p-3 rounded-full border border-white/20"
                        >
                            <FontAwesome name="close" size={24} color="white" />
                        </TouchableOpacity>
                        <View className="bg-black/60 px-4 py-2 rounded-full border border-white/20">
                            <Text className="text-white font-bold">AI Pest Scanner</Text>
                        </View>
                        <View style={{ width: 48 }} />
                    </View>
                </LinearGradient>
            </View>

            {/* Center Frame - Absolute Positioning */}
            <View style={styles.centerFrame} pointerEvents="none">
                <View className="w-80 h-80 border-4 border-lime-500/50 rounded-3xl items-center justify-center">
                    <View className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-lime-500 rounded-tl-3xl" />
                    <View className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-lime-500 rounded-tr-3xl" />
                    <View className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-lime-500 rounded-bl-3xl" />
                    <View className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-lime-500 rounded-br-3xl" />

                    <View className="bg-black/40 px-4 py-2 rounded-full">
                        <Text className="text-white font-bold text-center">Align plant in center</Text>
                    </View>
                </View>
            </View>

            {/* Bottom Overlay - Absolute Positioning */}
            <View style={styles.bottomOverlay} pointerEvents="box-none">
                <LinearGradient
                    colors={['transparent', 'rgba(0, 0, 0, 0.8)']}
                    style={styles.gradientBottom}
                >
                    <View className="items-center space-y-4 pb-10 px-6">
                        <Text className="text-white text-center mb-4">
                            Position the affected plant part within the frame
                        </Text>

                        <TouchableOpacity
                            onPress={takePicture}
                            disabled={isScanning}
                            className="items-center"
                        >
                            <View className={`w-20 h-20 rounded-full border-4 border-white items-center justify-center ${isScanning ? 'bg-lime-500/50' : 'bg-white'
                                }`}>
                                {isScanning ? (
                                    <View className="w-16 h-16 bg-lime-500 rounded-full" />
                                ) : (
                                    <View className="w-16 h-16 bg-lime-500 rounded-full" />
                                )}
                            </View>
                            <Text className="text-white mt-3 font-bold">
                                {isScanning ? 'Analyzing...' : 'Capture'}
                            </Text>
                        </TouchableOpacity>

                        <View className="flex-row items-center space-x-2 bg-white/10 px-4 py-2 rounded-full">
                            <FontAwesome name="lightbulb-o" size={14} color="#fbbf24" />
                            <Text className="text-gray-300 text-xs">Use good lighting for best results</Text>
                        </View>
                    </View>
                </LinearGradient>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'black',
    },
    camera: {
        flex: 1,
    },
    topOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
    },
    gradientTop: {
        paddingBottom: 32,
    },
    centerFrame: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        alignItems: 'center',
        justifyContent: 'center',
    },
    bottomOverlay: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
    },
    gradientBottom: {
        paddingTop: 32,
    },
});
