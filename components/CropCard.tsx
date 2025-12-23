import { View, Text } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

export default function CropCard({ crop }: { crop: any }) {
    const daysPlanted = Math.floor((new Date().getTime() - new Date(crop.plantingDate).getTime()) / (1000 * 60 * 60 * 24));

    return (
        <View className="bg-black/40 p-5 rounded-2xl border border-white/10 mb-4 backdrop-blur-md">
            <View className="flex-row justify-between items-center mb-3">
                <View className="flex-row items-center">
                    <View className="w-10 h-10 rounded-full bg-green-500/20 items-center justify-center border border-green-500/30">
                        <FontAwesome name="leaf" size={16} color="#4ade80" />
                    </View>
                    <View className="ml-4">
                        <Text className="text-lg font-bold text-white">{crop.name}</Text>
                        <Text className="text-gray-400 text-xs uppercase tracking-wide">{crop.variety}</Text>
                    </View>
                </View>

                <View className="bg-green-500/20 px-3 py-1 rounded-full border border-green-500/30">
                    <Text className="text-green-400 text-[10px] font-bold uppercase tracking-widest">{crop.status}</Text>
                </View>
            </View>

            {/* <Text className="text-gray-500 mb-4">{crop.variety}</Text> */}
            {/* Moved variety to header for tighter layout */}

            <View className="flex-row justify-between border-t border-white/10 pt-4 mt-2">
                <View>
                    <Text className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Planted On</Text>
                    <View className="flex-row items-center">
                        <FontAwesome name="calendar" size={10} color="#9ca3af" />
                        <Text className="text-sm font-semibold text-gray-200 ml-2">{new Date(crop.plantingDate).toLocaleDateString()}</Text>
                    </View>
                </View>
                <View>
                    <Text className="text-[10px] text-gray-500 uppercase tracking-widest mb-1 text-right">Growth Time</Text>
                    <View className="flex-row items-center justify-end">
                        <FontAwesome name="clock-o" size={10} color="#9ca3af" />
                        <Text className="text-sm font-semibold text-gray-200 ml-2">{daysPlanted} Days</Text>
                    </View>
                </View>
            </View>
        </View>
    );
}
