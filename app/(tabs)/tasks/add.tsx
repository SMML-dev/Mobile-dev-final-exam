import { View, Text, TextInput, TouchableOpacity, Alert, ScrollView, ImageBackground, Dimensions, KeyboardAvoidingView, Platform, Image } from 'react-native';
import { Stack, router } from 'expo-router';
import { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { tasksService } from '../../../services/tasks';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width, height } = Dimensions.get('window');

export default function AddTaskScreen() {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('medium');
    const [loading, setLoading] = useState(false);
    const [team, setTeam] = useState<any[]>([]);
    const [assignedTo, setAssignedTo] = useState<any>(null);

    useEffect(() => {
        loadTeam();
    }, []);

    const loadTeam = async () => {
        try {
            const stored = await AsyncStorage.getItem('team_list');
            if (stored) {
                setTeam(JSON.parse(stored));
            }
        } catch (e) {
            console.error(e);
        }
    };

    const handleSave = async () => {
        if (!title) {
            Alert.alert('Missing Information', 'Please enter a task title to continue.');
            return;
        }

        try {
            setLoading(true);
            const result = await tasksService.create({
                title,
                description,
                priority,
                status: 'pending',
                assignedTo: assignedTo ? { id: assignedTo.id, name: assignedTo.name, image: assignedTo.image } : null
            });
            Alert.alert('Success', 'Task created successfully!', [
                { text: 'View Tasks', onPress: () => router.push('/(tabs)/tasks') }
            ]);
        } catch (error: any) {
            console.error('Failed to create task:', error);
            const errorMessage = error.response?.data?.message || error.message || 'Unknown error';
            Alert.alert('Error', `Failed to create task: ${errorMessage}`);
        } finally {
            setLoading(false);
        }
    };

    const getPriorityColor = (p: string) => {
        switch (p) {
            case 'high': return 'bg-amber-500 border-amber-400';
            case 'medium': return 'bg-lime-500 border-lime-400';
            case 'low': return 'bg-blue-500 border-blue-400';
            default: return 'bg-gray-600 border-gray-500';
        }
    };

    return (
        <View className="flex-1 bg-slate-950">
            <Stack.Screen options={{
                headerShown: false,
            }} />
            <StatusBar style="light" />

            {/* BACKGROUND IMAGE & GRADIENT */}
            <ImageBackground
                source={{ uri: 'https://images.unsplash.com/photo-1530267981375-f0de937f5f13?q=80&w=2670&auto=format&fit=crop' }} // Tractor/Field Image
                className="absolute inset-0 w-full h-full"
                resizeMode="cover"
            >
                <LinearGradient
                    colors={['rgba(0, 0, 0, 0.85)', 'rgba(0, 0, 0, 0.98)']}
                    className="absolute inset-0"
                    start={{ x: 0.5, y: 0 }}
                    end={{ x: 0.5, y: 1 }}
                />
            </ImageBackground>

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                className="flex-1"
            >
                <View className="flex-1">
                    <ScrollView
                        contentContainerStyle={{ flexGrow: 1, paddingBottom: 100 }}
                        showsVerticalScrollIndicator={false}
                        className="pt-24 px-6"
                    >
                        {/* HEADER TEXT */}
                        <View className="mb-10">
                            <View className="flex-row items-center space-x-2 mb-2 bg-amber-500/20 self-start px-3 py-1 rounded-full border border-amber-500/30">
                                <FontAwesome name="check-square-o" size={12} color="#fbbf24" />
                                <Text className="text-amber-300 text-xs font-bold tracking-wider uppercase">New Assignment</Text>
                            </View>
                            <Text className="text-4xl text-white font-light">
                                Create <Text className="font-bold text-amber-400">Task</Text>
                            </Text>
                            <Text className="text-gray-300 mt-2 text-base font-medium">
                                Assign work to your team or schedule farm operations.
                            </Text>
                        </View>

                        {/* GLASS FORM CONTAINER */}
                        <View className="bg-black/40 border border-white/10 rounded-3xl p-6 backdrop-blur-md shadow-2xl">

                            <View className="space-y-8">
                                {/* TASK TITLE INPUT */}
                                <View>
                                    <Text className="text-gray-200 mb-3 font-bold text-sm uppercase tracking-wide ml-1">Task Title</Text>
                                    <View className="flex-row items-center bg-black/40 border border-white/20 rounded-2xl px-4 h-14 focus:border-amber-500 transition-colors">
                                        <FontAwesome name="tasks" size={18} color="#d1d5db" className="mr-3" />
                                        <TextInput
                                            className="flex-1 text-white text-lg font-medium placeholder:text-gray-400"
                                            placeholder="e.g. Water Millet Field"
                                            placeholderTextColor="#9ca3af"
                                            value={title}
                                            onChangeText={setTitle}
                                            selectionColor="#fbbf24"
                                        />
                                    </View>
                                    {/* Task Suggestions Chips */}
                                    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mt-3 flex-row pl-1" contentContainerStyle={{ gap: 8 }}>
                                        {['Watering', 'Pest Control', 'Harvesting', 'Composting', 'Tool Repair', 'Planting', 'Weeding'].map((task) => (
                                            <TouchableOpacity
                                                key={task}
                                                onPress={() => setTitle(task)}
                                                className="bg-white/10 border border-white/20 px-4 py-2 rounded-full"
                                            >
                                                <Text className="text-gray-200 text-xs font-semibold">{task}</Text>
                                            </TouchableOpacity>
                                        ))}
                                    </ScrollView>
                                </View>

                                {/* DESCRIPTION INPUT */}
                                <View>
                                    <Text className="text-gray-200 mb-3 font-bold text-sm uppercase tracking-wide ml-1">Description</Text>
                                    <View className="flex-row items-start bg-black/40 border border-white/20 rounded-2xl px-4 py-3 h-32 focus:border-amber-500 transition-colors">
                                        <FontAwesome name="align-left" size={18} color="#d1d5db" className="mr-3 mt-1" />
                                        <TextInput
                                            className="flex-1 text-white text-lg font-medium placeholder:text-gray-400 leading-6"
                                            placeholder="Add details about the task..."
                                            placeholderTextColor="#9ca3af"
                                            value={description}
                                            onChangeText={setDescription}
                                            multiline
                                            textAlignVertical="top"
                                            selectionColor="#fbbf24"
                                        />
                                    </View>
                                </View>

                                {/* TEAM ASSIGNMENT SELECTOR */}
                                <View>
                                    <Text className="text-gray-200 mb-4 font-bold text-sm uppercase tracking-wide ml-1">Assign To</Text>
                                    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row" contentContainerStyle={{ gap: 16, paddingRight: 20 }}>
                                        {team.length > 0 ? (
                                            team.map((member) => {
                                                const isSelected = assignedTo?.id === member.id;
                                                return (
                                                    <TouchableOpacity
                                                        key={member.id}
                                                        onPress={() => setAssignedTo(isSelected ? null : member)}
                                                        className={`items-center space-y-2 p-2 rounded-xl transition-all ${isSelected ? 'bg-amber-500/20 border border-amber-500' : 'bg-white/5 border border-white/10'}`}
                                                    >
                                                        <View className={`w-14 h-14 rounded-full overflow-hidden ${isSelected ? 'border-2 border-amber-500' : 'border border-white/20'}`}>
                                                            {member.image ? (
                                                                <Image source={{ uri: member.image }} className="w-full h-full" resizeMode="cover" />
                                                            ) : (
                                                                <View className="w-full h-full bg-gray-700 items-center justify-center">
                                                                    <FontAwesome name="user" size={20} color="white" />
                                                                </View>
                                                            )}
                                                        </View>
                                                        <Text className={`text-xs font-semibold ${isSelected ? 'text-amber-400' : 'text-gray-400'}`}>{member.name.split(' ')[0]}</Text>
                                                    </TouchableOpacity>
                                                )
                                            })
                                        ) : (
                                            <TouchableOpacity onPress={() => router.push('/team/add-member')} className="bg-white/5 p-4 rounded-xl border border-white/10 flex-row items-center space-x-2">
                                                <View className="w-10 h-10 bg-white/10 rounded-full items-center justify-center">
                                                    <FontAwesome name="plus" size={16} color="white" />
                                                </View>
                                                <Text className="text-gray-400 text-sm">Add Members First</Text>
                                            </TouchableOpacity>
                                        )}
                                    </ScrollView>
                                </View>

                                {/* PRIORITY SELECTOR */}
                                <View>
                                    <Text className="text-gray-300 mb-3 font-medium text-sm uppercase tracking-wide ml-1">Priority Level</Text>
                                    <View className="flex-row space-x-3">
                                        {['low', 'medium', 'high'].map((p) => {
                                            const isSelected = priority === p;
                                            return (
                                                <TouchableOpacity
                                                    key={p}
                                                    onPress={() => setPriority(p)}
                                                    className={`flex-1 h-12 rounded-xl items-center justify-center border transition-all ${isSelected
                                                        ? getPriorityColor(p)
                                                        : 'bg-white/5 border-white/10'
                                                        }`}
                                                >
                                                    <Text className={`font-bold capitalize ${isSelected ? 'text-white' : 'text-gray-500'}`}>
                                                        {p}
                                                    </Text>
                                                </TouchableOpacity>
                                            );
                                        })}
                                    </View>
                                </View>
                            </View>

                        </View>

                        <Text className="text-center text-gray-600 text-xs mt-8 mb-24">
                            Roots & Wings • Operations
                        </Text>

                    </ScrollView>

                    {/* STICKY FOOTER BUTTON */}
                    <View className="absolute bottom-6 left-6 right-6">
                        <TouchableOpacity
                            onPress={handleSave}
                            disabled={loading}
                            className={`bg-amber-500 h-16 rounded-2xl items-center justify-center shadow-xl shadow-amber-900/40 active:scale-95 transition-transform ${loading ? 'opacity-70' : ''}`}
                        >
                            {loading ? (
                                <Text className="text-gray-900 font-bold text-lg">Creating...</Text>
                            ) : (
                                <View className="flex-row items-center space-x-2">
                                    <FontAwesome name="check" size={20} color="#111827" />
                                    <Text className="text-gray-900 font-bold text-lg tracking-wide">ASSIGN TASK</Text>
                                </View>
                            )}
                        </TouchableOpacity>
                    </View>
                </View>
            </KeyboardAvoidingView>
        </View>
    );
}
