import { View, Text, TouchableOpacity, TextInput, Alert, ActivityIndicator, Image, Modal, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { Stack, useRouter, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { FontAwesome } from '@expo/vector-icons';
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';

const AVATAR_PRESETS = [
    'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop',
    'https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=400&h=400&fit=crop'
];

export default function EditMemberScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();

    const [name, setName] = useState('');
    const [role, setRole] = useState('');
    const [gender, setGender] = useState('Male');
    const [image, setImage] = useState('');
    const [loading, setLoading] = useState(false);
    const [member, setMember] = useState<any>(null);
    const [showImageModal, setShowImageModal] = useState(false);
    const [customUrl, setCustomUrl] = useState('');

    useEffect(() => {
        loadMember();
    }, [id]);

    const loadMember = async () => {
        try {
            const stored = await AsyncStorage.getItem('team_list');
            if (stored) {
                const list = JSON.parse(stored);
                // Ensure IDs match (string vs number safe check)
                const found = list.find((m: any) => m.id.toString() === id);
                if (found) {
                    setMember(found);
                    setName(found.name);
                    setRole(found.role);
                    setGender(found.gender || 'Male');
                    setImage(found.image || AVATAR_PRESETS[0]);
                } else {
                    Alert.alert('Error', 'Member not found');
                    router.back();
                }
            }
        } catch (e) {
            console.error(e);
        }
    };

    const handleUpdate = async () => {
        if (!name || !role) return;
        setLoading(true);
        try {
            const stored = await AsyncStorage.getItem('team_list');
            if (stored) {
                let list = JSON.parse(stored);
                const index = list.findIndex((m: any) => m.id.toString() === id);
                if (index !== -1) {
                    const originalId = list[index].id;
                    list[index] = {
                        ...list[index],
                        id: originalId,
                        name,
                        role,
                        gender,
                        image
                    };
                    await AsyncStorage.setItem('team_list', JSON.stringify(list));
                    Alert.alert('Success', 'Profile updated', [{ text: 'OK', onPress: () => router.back() }]);
                }
            }
        } catch (e) {
            Alert.alert('Error', 'Failed to update');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        Alert.alert('Confirm Delete', `Are you sure you want to remove ${name}?`, [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete',
                style: 'destructive',
                onPress: async () => {
                    try {
                        const stored = await AsyncStorage.getItem('team_list');
                        if (stored) {
                            let list = JSON.parse(stored);
                            list = list.filter((m: any) => m.id.toString() !== id);
                            await AsyncStorage.setItem('team_list', JSON.stringify(list));
                            router.back();
                        }
                    } catch (e) {
                        Alert.alert('Error', 'Failed to delete');
                    }
                }
            }
        ]);
    };

    const pickImage = async () => {
        try {
            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ImagePicker.MediaTypeOptions.Images,
                allowsEditing: true,
                aspect: [1, 1],
                quality: 1,
            });

            if (!result.canceled) {
                setImage(result.assets[0].uri);
                setShowImageModal(false);
            }
        } catch (error) {
            Alert.alert('Error', 'Failed to pick image');
        }
    };

    if (!member) return <View className="flex-1 bg-slate-950" />;

    return (
        <SafeAreaView className="flex-1 bg-slate-950" edges={['top', 'left', 'right']}>
            <Stack.Screen options={{ headerShown: false }} />
            <StatusBar style="light" />

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                className="flex-1"
            >
                <View className="px-6 pb-6 border-b border-white/10 flex-row items-center space-x-4 pt-4">
                    <TouchableOpacity onPress={() => router.back()} className="bg-white/10 p-3 rounded-full">
                        <FontAwesome name="arrow-left" size={20} color="white" />
                    </TouchableOpacity>
                    <Text className="text-white text-2xl font-bold">Edit Profile</Text>
                </View>

                <ScrollView className="flex-1 p-6" contentContainerStyle={{ paddingBottom: 100 }}>
                    <View className="items-center mb-6">
                        <TouchableOpacity onPress={() => setShowImageModal(true)}>
                            <View className="w-28 h-28 bg-white/10 rounded-full items-center justify-center border-2 border-blue-500 overflow-hidden relative">
                                {image ? (
                                    <Image source={{ uri: image }} className="w-full h-full" resizeMode="cover" />
                                ) : (
                                    <FontAwesome name="user" size={40} color="white" />
                                )}
                                <View className="absolute bottom-0 w-full bg-black/60 h-8 items-center justify-center">
                                    <FontAwesome name="camera" size={12} color="white" />
                                </View>
                            </View>
                        </TouchableOpacity>
                        <Text className="text-blue-400 text-sm mt-2 font-bold">Tap to change photo</Text>
                    </View>

                    <View className="space-y-6">
                        <View>
                            <Text className="text-gray-400 font-bold mb-2 uppercase text-xs tracking-wider">Full Name</Text>
                            <TextInput
                                value={name}
                                onChangeText={setName}
                                className="bg-white/5 border border-white/10 p-4 rounded-xl text-white font-semibold"
                            />
                        </View>

                        <View>
                            <Text className="text-gray-400 font-bold mb-2 uppercase text-xs tracking-wider">Role / Title</Text>
                            <TextInput
                                value={role}
                                onChangeText={setRole}
                                className="bg-white/5 border border-white/10 p-4 rounded-xl text-white font-semibold"
                            />
                        </View>

                        <View>
                            <Text className="text-gray-400 font-bold mb-2 uppercase text-xs tracking-wider">Gender</Text>
                            <View className="flex-row space-x-3">
                                {['Male', 'Female'].map((g) => (
                                    <TouchableOpacity
                                        key={g}
                                        onPress={() => setGender(g)}
                                        className={`flex-1 p-4 rounded-xl border ${gender === g ? 'bg-blue-600 border-blue-600' : 'bg-white/5 border-white/10'}`}
                                    >
                                        <Text className={`text-center font-bold ${gender === g ? 'text-white' : 'text-gray-400'}`}>{g}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>

                        <TouchableOpacity
                            onPress={handleUpdate}
                            disabled={loading}
                            className="bg-blue-600 p-5 rounded-xl items-center flex-row justify-center space-x-2 mt-4"
                        >
                            {loading ? <ActivityIndicator color="white" /> : <Text className="text-white font-bold text-lg">Save Changes</Text>}
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={handleDelete}
                            className="bg-red-500/10 border border-red-500/20 p-5 rounded-xl items-center flex-row justify-center space-x-2"
                        >
                            <FontAwesome name="trash" size={20} color="#ef4444" />
                            <Text className="text-red-400 font-bold text-lg">Remove Member</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>

            {/* IMAGE PICKER MODAL */}
            <Modal
                visible={showImageModal}
                transparent={true}
                animationType="slide"
                onRequestClose={() => setShowImageModal(false)}
            >
                <View className="flex-1 justify-end bg-black/80">
                    <View className="bg-slate-900 rounded-t-3xl p-6 h-3/4 border-t border-white/10">
                        <View className="flex-row justify-between items-center mb-6">
                            <Text className="text-white text-xl font-bold">Choose Profile Photo</Text>
                            <TouchableOpacity onPress={() => setShowImageModal(false)} className="p-2 bg-white/10 rounded-full">
                                <FontAwesome name="close" size={16} color="white" />
                            </TouchableOpacity>
                        </View>

                        <ScrollView showsVerticalScrollIndicator={false}>
                            {/* GALLERY OPTION */}
                            <TouchableOpacity
                                onPress={pickImage}
                                className="bg-blue-600 p-4 rounded-xl flex-row items-center justify-center space-x-3 mb-6 shadow-lg shadow-blue-600/20"
                            >
                                <FontAwesome name="image" size={20} color="white" />
                                <Text className="text-white font-bold text-lg">Choose from Gallery</Text>
                            </TouchableOpacity>

                            <Text className="text-gray-400 font-bold mb-3 uppercase text-xs tracking-wider">Or Enter URL</Text>
                            <View className="flex-row space-x-2 mb-6">
                                <TextInput
                                    value={customUrl}
                                    onChangeText={setCustomUrl}
                                    placeholder="https://..."
                                    placeholderTextColor="#6b7280"
                                    className="flex-1 bg-white/5 border border-white/10 p-3 rounded-xl text-white"
                                />
                                <TouchableOpacity
                                    onPress={() => {
                                        if (customUrl) {
                                            setImage(customUrl);
                                            setShowImageModal(false);
                                        }
                                    }}
                                    className="bg-white/10 p-3 rounded-xl justify-center border border-white/10"
                                >
                                    <FontAwesome name="check" size={16} color="white" />
                                </TouchableOpacity>
                            </View>

                            <Text className="text-gray-400 font-bold mb-3 uppercase text-xs tracking-wider">Or Select Preset</Text>
                            <View className="flex-row flex-wrap justify-between">
                                {AVATAR_PRESETS.map((url, idx) => (
                                    <TouchableOpacity
                                        key={idx}
                                        onPress={() => {
                                            setImage(url);
                                            setShowImageModal(false);
                                        }}
                                        className="w-[30%] aspect-square mb-4 rounded-xl overflow-hidden border-2 border-transparent active:border-blue-500"
                                    >
                                        <Image source={{ uri: url }} className="w-full h-full" resizeMode="cover" />
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </ScrollView>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
}
