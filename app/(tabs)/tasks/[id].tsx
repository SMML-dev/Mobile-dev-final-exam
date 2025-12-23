import { View, Text, ScrollView, TouchableOpacity, Image, Dimensions, ImageBackground, Alert } from 'react-native';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome } from '@expo/vector-icons';
import { useState, useEffect } from 'react';
import { tasksService } from '../../../services/tasks';

const { width } = Dimensions.get('window');

export default function TaskDetailScreen() {
    const { id } = useLocalSearchParams();
    const [task, setTask] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchTask();
    }, [id]);

    const fetchTask = async () => {
        try {
            const data = await tasksService.getById(id as string);
            setTask(data);
        } catch (error) {
            console.error('Failed to fetch task:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = async (newStatus: string) => {
        try {
            await tasksService.updateStatus(id as string, newStatus);
            setTask({ ...task, status: newStatus });
            Alert.alert('Success', `Task marked as ${newStatus}`);
        } catch (error) {
            Alert.alert('Error', 'Failed to update task status');
        }
    };

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'high': return { bg: '#ef4444', light: '#fef2f2', text: '#991b1b' };
            case 'medium': return { bg: '#f59e0b', light: '#fffbeb', text: '#92400e' };
            case 'low': return { bg: '#3b82f6', light: '#eff6ff', text: '#1e3a8a' };
            default: return { bg: '#6b7280', light: '#f3f4f6', text: '#1f2937' };
        }
    };

    if (loading) {
        return (
            <View className="flex-1 bg-slate-950 items-center justify-center">
                <Stack.Screen options={{ headerShown: false }} />
                <Text className="text-white">Loading...</Text>
            </View>
        );
    }

    if (!task) {
        return (
            <View className="flex-1 bg-slate-950 items-center justify-center px-6">
                <Stack.Screen options={{ headerShown: false }} />
                <FontAwesome name="exclamation-circle" size={60} color="#6b7280" />
                <Text className="text-white text-xl font-bold mt-4">Task not found</Text>
                <TouchableOpacity onPress={() => router.back()} className="mt-6 bg-amber-500 px-8 py-4 rounded-full">
                    <Text className="text-white font-bold">Go Back</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const priorityColors = getPriorityColor(task.priority);

    return (
        <View className="flex-1 bg-slate-950">
            <Stack.Screen options={{ headerShown: false }} />
            <StatusBar style="light" />

            {/* BACKGROUND */}
            <ImageBackground
                source={{ uri: 'https://images.unsplash.com/photo-1530267981375-f0de937f5f13?q=80&w=2670&auto=format&fit=crop' }}
                className="absolute inset-0 w-full h-full"
                resizeMode="cover"
            >
                <LinearGradient
                    colors={['rgba(2, 6, 23, 0.85)', 'rgba(2, 6, 23, 0.95)']}
                    className="absolute inset-0"
                />
            </ImageBackground>

            <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
                {/* HEADER */}
                <View className="pt-16 px-6 pb-6">
                    <TouchableOpacity
                        onPress={() => router.back()}
                        className="bg-white/10 p-3 rounded-full self-start mb-6 border border-white/20"
                    >
                        <FontAwesome name="arrow-left" size={20} color="white" />
                    </TouchableOpacity>

                    <View className="flex-row items-center space-x-2 mb-3 bg-amber-500/20 self-start px-3 py-1 rounded-full border border-amber-500/30">
                        <FontAwesome name="check-square-o" size={12} color="#f59e0b" />
                        <Text className="text-amber-300 text-xs font-bold tracking-wider uppercase">Task Details</Text>
                    </View>

                    <Text className="text-4xl text-white font-bold mb-2">{task.title}</Text>

                    {/* Priority & Status Badges */}
                    <View className="flex-row items-center space-x-3 mt-4">
                        <View style={{ backgroundColor: `${priorityColors.bg}20`, borderColor: `${priorityColors.bg}40` }} className="px-4 py-2 rounded-full border">
                            <Text style={{ color: priorityColors.bg }} className="text-xs font-bold uppercase tracking-wide">
                                {task.priority} Priority
                            </Text>
                        </View>
                        <View className={`px-4 py-2 rounded-full border ${task.status === 'completed' ? 'bg-green-500/20 border-green-500/40' : 'bg-white/10 border-white/20'}`}>
                            <Text className={`text-xs font-bold uppercase tracking-wide ${task.status === 'completed' ? 'text-green-400' : 'text-gray-300'}`}>
                                {task.status}
                            </Text>
                        </View>
                    </View>
                </View>

                {/* DESCRIPTION */}
                {task.description && (
                    <View className="px-6 mb-6">
                        <Text className="text-white text-lg font-bold mb-3">Description</Text>
                        <View className="bg-white/5 border border-white/10 rounded-2xl p-5">
                            <Text className="text-gray-300 leading-6">{task.description}</Text>
                        </View>
                    </View>
                )}

                {/* DETAILS GRID */}
                <View className="px-6 mb-6">
                    <Text className="text-white text-lg font-bold mb-4">Details</Text>
                    <View className="bg-white/5 border border-white/10 rounded-2xl p-5 space-y-4">
                        <DetailRow icon="calendar" label="Created" value={new Date(task.createdAt || Date.now()).toLocaleDateString()} />
                        <DetailRow icon="user" label="Assigned To" value="Farm Team" />
                        <DetailRow icon="map-marker" label="Location" value="Main Field" />
                        <DetailRow icon="clock-o" label="Duration" value="2-3 hours" />
                    </View>
                </View>

                {/* ACTIONS */}
                <View className="px-6 mb-24">
                    <Text className="text-white text-lg font-bold mb-4">Actions</Text>
                    <View className="space-y-3">
                        {task.status !== 'completed' && (
                            <TouchableOpacity
                                onPress={() => handleStatusChange('completed')}
                                className="bg-green-500/20 border border-green-500/30 rounded-2xl p-5 active:bg-green-500/30 flex-row items-center justify-between"
                            >
                                <View className="flex-row items-center space-x-4">
                                    <View className="bg-green-500/20 w-12 h-12 rounded-full items-center justify-center">
                                        <FontAwesome name="check-circle" size={22} color="#22c55e" />
                                    </View>
                                    <Text className="text-white font-bold text-lg">Mark as Complete</Text>
                                </View>
                                <FontAwesome name="chevron-right" size={16} color="#6b7280" />
                            </TouchableOpacity>
                        )}

                        <TouchableOpacity className="bg-white/5 border border-white/10 rounded-2xl p-5 active:bg-white/10 flex-row items-center justify-between">
                            <View className="flex-row items-center space-x-4">
                                <View className="bg-blue-500/20 w-12 h-12 rounded-full items-center justify-center">
                                    <FontAwesome name="camera" size={20} color="#3b82f6" />
                                </View>
                                <Text className="text-white font-bold">Add Photos</Text>
                            </View>
                            <FontAwesome name="chevron-right" size={16} color="#6b7280" />
                        </TouchableOpacity>

                        <TouchableOpacity className="bg-white/5 border border-white/10 rounded-2xl p-5 active:bg-white/10 flex-row items-center justify-between">
                            <View className="flex-row items-center space-x-4">
                                <View className="bg-purple-500/20 w-12 h-12 rounded-full items-center justify-center">
                                    <FontAwesome name="pencil" size={20} color="#8b5cf6" />
                                </View>
                                <Text className="text-white font-bold">Add Notes</Text>
                            </View>
                            <FontAwesome name="chevron-right" size={16} color="#6b7280" />
                        </TouchableOpacity>

                        <TouchableOpacity className="bg-white/5 border border-white/10 rounded-2xl p-5 active:bg-white/10 flex-row items-center justify-between">
                            <View className="flex-row items-center space-x-4">
                                <View className="bg-red-500/20 w-12 h-12 rounded-full items-center justify-center">
                                    <FontAwesome name="trash" size={20} color="#ef4444" />
                                </View>
                                <Text className="text-white font-bold">Delete Task</Text>
                            </View>
                            <FontAwesome name="chevron-right" size={16} color="#6b7280" />
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </View>
    );
}

function DetailRow({ icon, label, value }: { icon: any, label: string, value: string }) {
    return (
        <View className="flex-row items-center justify-between">
            <View className="flex-row items-center space-x-3 flex-1">
                <FontAwesome name={icon} size={16} color="#9ca3af" />
                <Text className="text-gray-400 text-sm">{label}</Text>
            </View>
            <Text className="text-white font-semibold">{value}</Text>
        </View>
    );
}
