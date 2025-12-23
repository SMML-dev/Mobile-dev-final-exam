import { View, Text, ImageBackground } from 'react-native';

export default function FarmMap({ }: any) {
    return (
        <ImageBackground
            source={{ uri: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2674&auto=format&fit=crop' }}
            className="flex-1 justify-center items-center"
        >
            <View className="bg-black/80 p-4 rounded-xl">
                <Text className="text-white font-bold">Interactive Map available on Mobile App</Text>
            </View>
        </ImageBackground>
    );
}
