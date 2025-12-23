import { View, Text, ScrollView, TouchableOpacity, Image, Dimensions, ImageBackground, Alert } from 'react-native';
import { Stack, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome } from '@expo/vector-icons';
import { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const { width } = Dimensions.get('window');

const DEFAULT_TEAM = [
    { id: 1, name: 'Fatou Sarr', role: 'Field Manager', tasks: 12, completed: 10, image: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg' },
    { id: 2, name: 'Ibrahima Ndiaye', role: 'Irrigation Specialist', tasks: 8, completed: 8, image: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg' },
    { id: 3, name: 'Aminata Diop', role: 'Harvest Coordinator', tasks: 15, completed: 12, image: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg' },
    { id: 4, name: 'Moussa Ba', role: 'Equipment Operator', tasks: 6, completed: 5, image: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg' },
];

export default function TeamScreen() {
    const [team, setTeam] = useState(DEFAULT_TEAM);

    useFocusEffect(
        useCallback(() => {
            loadTeam();
        }, [])
    );

    const loadTeam = async () => {
        try {
            const stored = await AsyncStorage.getItem('team_list');
            if (stored) {
                setTeam(JSON.parse(stored));
            } else {
                // Initialize default on first run
                await AsyncStorage.setItem('team_list', JSON.stringify(DEFAULT_TEAM));
            }
        } catch (e) {
            console.error(e);
        }
    };

    const stats = {
        totalMembers: team.length,
        activeTasks: team.reduce((acc: number, member: any) => acc + (member.tasks - member.completed), 0),
        avgCompletion: team.length > 0 ? Math.round((team.reduce((acc: number, m: any) => acc + (m.completed / (m.tasks || 1)), 0) / team.length) * 100) : 0
    };

    return (
        <View className="flex-1 bg-slate-950">
            <Stack.Screen options={{ headerShown: false }} />
            <StatusBar style="light" />

            {/* BACKGROUND */}
            <ImageBackground
                source={{ uri: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=1000&auto=format&fit=crop' }}
                className="absolute inset-0 w-full h-full"
                resizeMode="cover"
            >
                <LinearGradient
                    colors={['rgba(0,0,0,0.7)', 'rgba(0,0,0,0.9)']}
                    style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }}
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

                    <View className="flex-row items-center justify-between">
                        <View className="flex-1">
                            <View className="flex-row items-center space-x-2 mb-3 bg-blue-500/20 self-start px-3 py-1 rounded-full border border-blue-500/30">
                                <FontAwesome name="users" size={12} color="#3b82f6" />
                                <Text className="text-blue-300 text-xs font-bold tracking-wider uppercase">Team</Text>
                            </View>
                            <Text className="text-4xl text-white font-light mb-2">
                                Team <Text className="font-bold text-blue-400">Management</Text>
                            </Text>
                        </View>
                        <TouchableOpacity
                            onPress={() => router.push('/team/add-member')}
                            className="bg-blue-500 p-3 rounded-full shadow-lg shadow-blue-500/30"
                        >
                            <FontAwesome name="plus" size={20} color="white" />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* TEAM STATS */}
                <View className="px-6 mb-6">
                    <View className="bg-black/40 border border-white/10 rounded-3xl p-6">
                        <View className="flex-row justify-around">
                            <StatItem icon="users" label="Team Members" value={stats.totalMembers.toString()} />
                            <StatItem icon="tasks" label="Active Tasks" value={stats.activeTasks.toString()} />
                            <StatItem icon="check-circle" label="Completion" value={`${stats.avgCompletion}%`} />
                        </View>
                    </View>
                </View>

                {/* TEAM MEMBERS */}
                <View className="px-6 mb-24">
                    <Text className="text-white text-lg font-bold mb-4">Team Members</Text>
                    <View className="space-y-4">
                        {team.map((member: any) => (
                            <TeamMemberCard
                                key={member.id}
                                member={member}
                                onPress={() => router.push({ pathname: '/team/[id]', params: { id: member.id } })}
                            />
                        ))}
                    </View>
                </View>
            </ScrollView>
        </View>
    );
}

function StatItem({ icon, label, value }: { icon: any, label: string, value: string }) {
    return (
        <View className="items-center">
            <FontAwesome name={icon} size={20} color="#3b82f6" style={{ marginBottom: 8 }} />
            <Text className="text-white text-2xl font-bold mb-1">{value}</Text>
            <Text className="text-gray-400 text-xs uppercase tracking-wide">{label}</Text>
        </View>
    );
}

function TeamMemberCard({ member, onPress }: { member: any, onPress: () => void }) {
    // Handle cases where tasks might be 0 to avoid NaN
    const tasks = member.tasks || 1;
    const completionRate = Math.round((member.completed / tasks) * 100);

    return (
        <TouchableOpacity onPress={onPress} className="bg-black/40 border border-white/10 rounded-2xl p-5 active:bg-white/10">
            <View className="flex-row items-center space-x-4 mb-4">
                <View className="w-16 h-16 bg-blue-500/20 rounded-full items-center justify-center border-2 border-blue-500/40 overflow-hidden">
                    {member.image && member.image !== 'default' ? (
                        <Image source={{ uri: member.image }} className="w-full h-full" resizeMode="cover" />
                    ) : (
                        <FontAwesome name="user" size={28} color="#3b82f6" />
                    )}
                </View>
                <View className="flex-1">
                    <Text className="text-white text-lg font-bold mb-1">{member.name}</Text>
                    <Text className="text-gray-400 text-sm">{member.role}</Text>
                </View>
                <TouchableOpacity className="bg-white/10 p-2 rounded-full">
                    <FontAwesome name="ellipsis-v" size={16} color="#9ca3af" />
                </TouchableOpacity>
            </View>

            <View className="flex-row items-center justify-between mb-2">
                <Text className="text-gray-400 text-sm">Task Progress</Text>
                <Text className="text-white font-semibold">{member.completed}/{member.tasks || 0} completed</Text>
            </View>

            <View className="bg-white/10 h-2 rounded-full overflow-hidden">
                <View
                    style={{ width: `${completionRate}%` }}
                    className="h-full bg-blue-500 rounded-full"
                />
            </View>
            <Text className="text-gray-400 text-xs mt-1 text-right">{completionRate}%</Text>
        </TouchableOpacity>
    );
}
