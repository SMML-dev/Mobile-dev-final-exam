import { View, Text, TouchableOpacity, ImageBackground, Dimensions } from 'react-native';
import { Link, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

export default function WelcomeScreen() {
    return (
        <View className="flex-1 bg-black">
            <Stack.Screen options={{ headerShown: false }} />
            <StatusBar style="light" />

            <ImageBackground
                source={{ uri: 'https://images.unsplash.com/photo-1625246333195-24d16c507e21?q=80&w=1000&auto=format&fit=crop' }} // Stunning sunset field
                className="flex-1"
                resizeMode="cover"
            >
                {/* Dark Gradient Overlay for text readability */}
                <View className="absolute inset-0 bg-black/30" />
                <View className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" style={{ backgroundColor: 'rgba(0,0,0,0.4)' }} />
                {/* NativeWind might not handle complex gradients perfectly without plugins, so simple rgba overlay is better for stability */}

                <View className="flex-1 justify-between px-8 py-16">
                    {/* Top Branding */}
                    <View className="flex-row items-center space-x-3 mt-8">
                        <View className="w-10 h-10 bg-white/20 rounded-full items-center justify-center border border-white/30 backdrop-blur-md">
                            <Text className="text-white font-bold text-lg">RW</Text>
                        </View>
                        <Text className="text-white font-bold text-lg tracking-[4px] uppercase opacity-90">Roots & Wings</Text>
                    </View>

                    {/* Main Content */}
                    <View>
                        <Text className="text-lime-400 font-bold tracking-widest uppercase mb-4 pl-1">The Future of Agriculture</Text>
                        <Text className="text-white text-6xl font-bold leading-[1.1] mb-6 shadow-lg">
                            Grow
                            <Text className="text-lime-500"> Smarter.</Text>
                            {'\n'}Harvest
                            <Text className="text-amber-400"> Better.</Text>
                        </Text>

                        <Text className="text-gray-300 text-lg leading-7 max-w-[90%] mb-10 font-medium">
                            Manage your entire farm lifecycle from your pocket. Precision tools for modern farmers.
                        </Text>

                        {/* Action Buttons */}
                        <View className="space-y-12">
                            <Link href="/auth/register" asChild>
                                <TouchableOpacity className="bg-lime-500 h-16 rounded-2xl items-center justify-center shadow-lg shadow-lime-500/30 active:bg-lime-600 active:scale-95 transition-transform">
                                    <Text className="text-white font-bold text-xl tracking-wide">Get Started</Text>
                                </TouchableOpacity>
                            </Link>

                            <Link href="/auth/login" asChild>
                                <TouchableOpacity className="bg-white/10 h-16 rounded-2xl items-center justify-center border border-white/20 active:bg-white/20 backdrop-blur-md">
                                    <Text className="text-white font-bold text-xl tracking-wide">I have an account</Text>
                                </TouchableOpacity>
                            </Link>
                        </View>
                    </View>
                </View>
            </ImageBackground>
        </View>
    );
}
