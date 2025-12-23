import { View, Text, TouchableOpacity } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

const TYPE_ICONS: any = {
    note: { icon: 'sticky-note-o', color: '#fbbf24' },
    photo: { icon: 'camera', color: '#60a5fa' },
    irrigation: { icon: 'tint', color: '#3b82f6' },
    harvest: { icon: 'leaf', color: '#a3e635' },
    observation: { icon: 'eye', color: '#c084fc' }
};

export default function ActivityCard({ activity, onPhotosPress }: { activity: any, onPhotosPress?: (photos: string[]) => void }) {
    const typeConfig = TYPE_ICONS[activity.type] || { icon: 'map-pin', color: '#9ca3af' };
    const date = new Date(activity.date).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });

    return (
        <View className="flex-row mb-6">
            {/* Timeline line */}
            <View className="items-center mr-4">
                <View
                    style={{ borderColor: typeConfig.color }}
                    className="w-10 h-10 rounded-full items-center justify-center border-2 bg-slate-900 shadow-lg z-10"
                >
                    <FontAwesome name={typeConfig.icon} size={16} color={typeConfig.color} />
                </View>
                <View className="w-0.5 flex-1 bg-white/10 mt-2" />
            </View>

            <View className="flex-1 pb-4">
                <Text className="text-xs text-gray-400 font-bold mb-1 uppercase tracking-wider">{date}</Text>
                <View className="bg-black/40 p-4 rounded-2xl border border-white/10 backdrop-blur-md">
                    <Text className="text-gray-200 leading-6 text-sm italic">{activity.content}</Text>
                    {/* Placeholder for photos if we had them */}
                    {activity.photos?.length > 0 && (
                        <TouchableOpacity
                            onPress={() => onPhotosPress && onPhotosPress(activity.photos)}
                            className="mt-3 flex-row items-center space-x-2 bg-blue-500/10 self-start px-3 py-2 rounded-lg border border-blue-500/20 active:bg-blue-500/20"
                        >
                            <FontAwesome name="image" size={12} color="#60a5fa" />
                            <Text className="text-xs text-blue-400 font-bold ml-2">{activity.photos.length} Photos</Text>
                            <FontAwesome name="chevron-right" size={10} color="#60a5fa" style={{ marginLeft: 4, opacity: 0.5 }} />
                        </TouchableOpacity>
                    )}
                </View>
            </View>
        </View>
    );
}
