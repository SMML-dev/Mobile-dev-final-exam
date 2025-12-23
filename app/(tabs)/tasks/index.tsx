import { View, Text, FlatList, TouchableOpacity, RefreshControl, ImageBackground, Dimensions } from 'react-native';
import { Link, Stack, router } from 'expo-router';
import { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome } from '@expo/vector-icons';
import { tasksService } from '../../../services/tasks';
import TaskCard from '../../../components/TaskCard';

const { width } = Dimensions.get('window');

export default function TasksScreen() {
    const [tasks, setTasks] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    const fetchTasks = async () => {
        try {
            setLoading(true);
            const data = await tasksService.getAll();
            setTasks(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = async (id: string, status: string) => {
        try {
            await tasksService.updateStatus(id, status);
            fetchTasks(); // Refresh list
        } catch (error) {
            console.error("Failed to update task status", error);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    return (
        <View className="flex-1 bg-slate-950">
            <Stack.Screen options={{
                headerShown: false,
                headerTransparent: true,
                headerTintColor: 'white',
                headerTitle: '',
                // headerBackTitleVisible: false, // Removed to fix lint/type error
                gestureEnabled: true,
                gestureDirection: 'horizontal',
                animation: 'slide_from_right'
            }} />
            <StatusBar style="light" />

            {/* BACKGROUND IMAGE & GRADIENT */}
            <ImageBackground
                source={{ uri: 'https://images.unsplash.com/photo-1416339442236-8ceb164046f8?q=80&w=2592&auto=format&fit=crop' }} // Task/productivity theme
                className="absolute inset-0 w-full h-full"
                resizeMode="cover"
            >
                <LinearGradient
                    colors={['rgba(0,0,0,0.7)', 'rgba(0,0,0,0.9)']}
                    style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }}
                />
            </ImageBackground>

            <View className="flex-1 pt-24 px-4">
                {/* HEADER */}
                <View className="mb-6 px-2">
                    <View className="flex-row items-center justify-between">
                        <View className="flex-row items-center">
                            <TouchableOpacity
                                onPress={() => router.back()}
                                className="mr-4 bg-white/10 w-10 h-10 rounded-full items-center justify-center border border-white/10 active:bg-white/20"
                            >
                                <FontAwesome name="arrow-left" size={16} color="white" />
                            </TouchableOpacity>
                            <View>
                                <View className="flex-row items-center space-x-2 mb-2 bg-amber-500/20 self-start px-3 py-1 rounded-full border border-amber-500/30">
                                    <FontAwesome name="check-square-o" size={12} color="#f59e0b" />
                                    <Text className="text-amber-300 text-xs font-bold tracking-wider uppercase ml-2">Operations</Text>
                                </View>
                                <Text className="text-4xl text-white font-light">
                                    Daily <Text className="font-bold text-amber-400">Tasks</Text>
                                </Text>
                            </View>
                        </View>

                        <TouchableOpacity
                            onPress={() => router.push('/(tabs)/tasks/add')}
                            className="bg-amber-500 p-3 rounded-full shadow-lg shadow-amber-500/30 active:scale-95 transition-transform"
                        >
                            <FontAwesome name="plus" size={20} color="white" />
                        </TouchableOpacity>
                    </View>
                    <Text className="text-gray-400 mt-2 text-sm bg-black/20 p-2 rounded-lg self-start overflow-hidden backdrop-blur-sm">
                        Manage field operations and daily activities.
                    </Text>
                </View>

                {/* CONTENT */}
                {tasks.length === 0 && !loading ? (
                    <View className="flex-1 justify-center items-center pb-20">
                        <View className="w-24 h-24 bg-black/40 rounded-full items-center justify-center mb-6 border border-white/10 backdrop-blur-md relative">
                            <View className="absolute inset-0 bg-amber-500/10 rounded-full blur-xl" />
                            <FontAwesome name="tasks" size={40} color="#f59e0b" />
                        </View>
                        <Text className="text-white text-2xl font-bold mb-2 text-center">No tasks assigned</Text>
                        <Text className="text-gray-400 text-center mb-8 max-w-xs leading-6">
                            Create your first task to organize and track farm operations efficiently.
                        </Text>

                        <TouchableOpacity
                            onPress={() => router.push('/(tabs)/tasks/add')}
                            className="bg-amber-500 px-8 py-4 rounded-full shadow-2xl shadow-amber-900/50 active:scale-95 transition-transform border border-amber-400"
                        >
                            <Text className="text-white font-bold tracking-widest text-sm uppercase">Create a Task</Text>
                        </TouchableOpacity>
                    </View>
                ) : (
                    <FlatList
                        data={tasks}
                        keyExtractor={(item) => item._id}
                        renderItem={({ item }) => (
                            <View className="mb-4">
                                <TaskCard task={item} onStatusChange={handleStatusChange} />
                            </View>
                        )}
                        contentContainerStyle={{ paddingBottom: 100 }}
                        showsVerticalScrollIndicator={false}
                        refreshControl={<RefreshControl refreshing={loading} onRefresh={fetchTasks} tintColor="#f59e0b" />}
                    />
                )}
            </View>
        </View>
    );
}
