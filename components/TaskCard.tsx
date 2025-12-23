import { View, Text, TouchableOpacity, Image } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

const PRIORITY_COLORS: any = {
    low: { bg: 'bg-blue-500/20', border: 'border-blue-500/30', text: 'text-blue-400', icon: '#60a5fa' },
    medium: { bg: 'bg-amber-500/20', border: 'border-amber-500/30', text: 'text-amber-400', icon: '#f59e0b' },
    high: { bg: 'bg-red-500/20', border: 'border-red-500/30', text: 'text-red-400', icon: '#ef4444' },
};

export default function TaskCard({ task, onStatusChange }: { task: any, onStatusChange: (id: string, status: string) => void }) {

    const priorityStyle = PRIORITY_COLORS[task.priority] || PRIORITY_COLORS.medium;

    return (
        <View className="bg-black/40 p-5 rounded-2xl border border-white/10 mb-4 backdrop-blur-md">
            <View className="flex-row justify-between items-start mb-3">
                <View className="flex-1 mr-3">
                    <View className="flex-row items-center mb-2">
                        <View className={`w-8 h-8 rounded-full ${priorityStyle.bg} items-center justify-center border ${priorityStyle.border}`}>
                            <FontAwesome name="check-square-o" size={14} color={priorityStyle.icon} />
                        </View>
                        <Text className="text-lg font-bold text-white ml-3">{task.title}</Text>
                    </View>
                    {task.description ? (
                        <Text className="text-gray-400 text-sm leading-5 ml-11">{task.description}</Text>
                    ) : null}
                </View>

                <View className={`${priorityStyle.bg} px-3 py-1 rounded-full border ${priorityStyle.border}`}>
                    <Text className={`${priorityStyle.text} text-[10px] font-bold uppercase tracking-widest`}>{task.priority}</Text>
                </View>
            </View>

            <View className="flex-row justify-between items-end mt-4 pt-4 border-t border-white/10">
                <View className="flex-1 flex-row flex-wrap gap-x-6 gap-y-2 pr-2">
                    <View>
                        <Text className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Status</Text>
                        <View className="flex-row items-center h-6">
                            <FontAwesome
                                name={task.status === 'completed' ? 'check-circle' : 'clock-o'}
                                size={10}
                                color={task.status === 'completed' ? '#4ade80' : '#9ca3af'}
                            />
                            <Text className={`text-sm font-semibold capitalize ml-2 ${task.status === 'completed' ? 'text-green-400' : 'text-gray-300'}`}>
                                {task.status}
                            </Text>
                        </View>
                    </View>

                    <View>
                        <Text className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Assigned</Text>
                        <View className="flex-row items-center h-6">
                            {task.assignedTo && task.assignedTo.image ? (
                                <Image source={{ uri: task.assignedTo.image }} className="w-5 h-5 rounded-full border border-white/20" />
                            ) : (
                                <FontAwesome name="user-circle" size={16} color={task.assignedTo ? "#fff" : "#9ca3af"} />
                            )}
                            <Text className={`text-sm font-semibold ml-2 ${task.assignedTo ? 'text-gray-300' : 'text-gray-500'}`}>
                                {task.assignedTo?.name ? task.assignedTo.name.split(' ')[0] : 'Member'}
                            </Text>
                        </View>
                    </View>
                </View>


                {task.status !== 'completed' ? (
                    <TouchableOpacity
                        onPress={() => onStatusChange(task._id, 'completed')}
                        className="bg-green-500/20 px-4 py-2 rounded-xl border border-green-500/30 active:bg-green-500/30"
                    >
                        <Text className="text-green-400 font-bold text-xs uppercase tracking-wide">Done</Text>
                    </TouchableOpacity>
                ) : (
                    <View className="bg-white/5 px-4 py-2 rounded-xl border border-white/10">
                        <Text className="text-gray-500 font-bold text-xs uppercase tracking-wide">Done ✓</Text>
                    </View>
                )}
            </View>
        </View>
    );
}
