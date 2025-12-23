
import { View, Text, ScrollView, TouchableOpacity, Image, Dimensions, ImageBackground, Alert, TextInput, KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome } from '@expo/vector-icons';
import { useState, useEffect } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import * as Haptics from 'expo-haptics';

const { width } = Dimensions.get('window');

const s = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#020617' },
    hero: { height: 288, position: 'relative', paddingBottom: 32 },
    heroImage: { width: '100%', height: '100%' },
    gradient: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 },
    backButton: {
        position: 'absolute', left: 24,
        backgroundColor: 'rgba(0,0,0,0.4)', padding: 12, borderRadius: 9999,
        zIndex: 10, borderColor: 'rgba(255,255,255,0.1)', borderWidth: 1
    },
    actionButton: {
        position: 'absolute', right: 24, borderRadius: 9999, zIndex: 10,
        padding: 12
    },
    farmInfoContainer: { position: 'absolute', bottom: 24, left: 24, right: 24 },
    badge: {
        flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start',
        backgroundColor: 'rgba(132, 204, 22, 0.2)', paddingHorizontal: 12, paddingVertical: 4,
        borderRadius: 9999, borderColor: 'rgba(132, 204, 22, 0.3)', borderWidth: 1, marginBottom: 8
    },
    badgeText: { color: '#bef264', fontSize: 12, fontWeight: 'bold', letterSpacing: 1, textTransform: 'uppercase', marginLeft: 6 },
    farmName: { color: 'white', fontSize: 36, fontWeight: 'bold', marginBottom: 4, textShadowColor: 'rgba(0,0,0,0.5)', textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 2 },
    farmNameInput: { color: 'white', fontSize: 30, fontWeight: 'bold', marginBottom: 4, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.3)', paddingBottom: 4 },
    locationRow: { flexDirection: 'row', alignItems: 'center' },
    locationText: { color: '#d1d5db', fontSize: 16, marginLeft: 6 },
    locationInput: { color: '#d1d5db', fontSize: 16, marginLeft: 6, flex: 1, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.3)', paddingBottom: 0 },

    ownerSection: { paddingHorizontal: 24, marginTop: -16, marginBottom: 24 },
    card: { backgroundColor: 'rgba(0,0,0,0.4)', borderColor: 'rgba(255,255,255,0.1)', borderWidth: 1, borderRadius: 24, padding: 24 },
    ownerRow: { flexDirection: 'row', alignItems: 'center' },
    avatar: {
        width: 64, height: 64, borderRadius: 9999, alignItems: 'center', justifyContent: 'center',
        backgroundColor: 'rgba(132, 204, 22, 0.2)', borderColor: 'rgba(132, 204, 22, 0.4)', borderWidth: 2, overflow: 'hidden', marginRight: 16
    },
    ownerInfo: { flex: 1 },
    section: { paddingHorizontal: 24, marginBottom: 24 },
    sectionTitle: { color: 'white', fontSize: 20, fontWeight: 'bold', marginBottom: 16 },
    statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },

    logoutBtn: {
        flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
        backgroundColor: 'rgba(239, 68, 68, 0.1)', borderColor: 'rgba(239, 68, 68, 0.2)', borderWidth: 1,
        padding: 16, borderRadius: 16
    }
});

export default function FarmProfileScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const [isEditing, setIsEditing] = useState(false);
    const [farmData, setFarmData] = useState({
        name: "Makhamat Farm",
        owner: "Mor Lo",
        location: "Mboro, Thies, Senegal",
        size: "5.2",
        established: "2020",
        crops: 9,
        workers: 5,
        registryId: "SN-DAK-2020-1523",
        soil: "Sandy loam",
        water: "Well & Rainwater",
        primaryCrops: "Groundnuts, Potatoes, Onions",
        cert: "Organic (pending)",
        image: 'https://images.unsplash.com/photo-1625246333195-58197bd47f26?q=80&w=2672&auto=format&fit=crop',
        avatar: undefined
    });

    const [editForm, setEditForm] = useState(farmData);

    useEffect(() => {
        const loadProfile = async () => {
            try {
                const saved = await AsyncStorage.getItem('farm_profile_v2');
                if (saved) {
                    setFarmData(JSON.parse(saved));
                }
            } catch (e) {
                console.error("Failed to load profile", e);
            }
        };
        loadProfile();
    }, []);

    const handleEditToggle = async () => {
        try { await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); } catch (e) { }

        if (isEditing) {
            setEditForm(farmData);
            setIsEditing(false);
        } else {
            setEditForm(farmData);
            setIsEditing(true);
        }
    };

    const handleSave = async () => {
        try { await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success); } catch (e) { }

        setFarmData(editForm);
        try {
            await AsyncStorage.setItem('farm_profile_v2', JSON.stringify(editForm));
        } catch (e) {
            console.error("Failed to save profile", e);
        }
        setIsEditing(false);
        Alert.alert("Success", "Profile updated successfully");
    };

    const pickImage = async (field: 'image' | 'avatar') => {
        try {
            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ImagePicker.MediaTypeOptions.Images,
                allowsEditing: true,
                aspect: field === 'avatar' ? [1, 1] : [16, 9],
                quality: 1,
            });

            if (!result.canceled) {
                setEditForm(prev => ({ ...prev, [field]: result.assets[0].uri }));
            }
        } catch (error) {
            Alert.alert('Error', 'Failed to pick image');
        }
    };

    const handlePhotoChange = (type: 'cover' | 'avatar') => {
        if (!isEditing) return;
        Alert.alert(`Change ${type === 'cover' ? 'Cover' : 'Profile'} Photo`, "Choose an option", [
            { text: "Choose from Gallery", onPress: () => pickImage(type === 'cover' ? 'image' : 'avatar') },
            { text: "Cancel", style: 'cancel' }
        ]);
    };

    return (
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={s.container}>
            <StatusBar style="light" />

            <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
                {/* HERO SECTION */}
                <View style={s.hero}>
                    <TouchableOpacity
                        activeOpacity={0.9}
                        onPress={() => handlePhotoChange('cover')}
                        disabled={!isEditing}
                    >
                        <ImageBackground
                            source={{ uri: isEditing ? editForm.image : farmData.image }}
                            style={s.heroImage}
                            resizeMode="cover"
                        >
                            <LinearGradient
                                colors={['rgba(0,0,0,0.4)', 'rgba(0,0,0,0.9)']}
                                style={s.gradient}
                            />

                            {/* Back Button */}
                            <TouchableOpacity
                                onPress={() => router.back()}
                                style={[s.backButton, { top: insets.top + 10 }]}
                            >
                                <FontAwesome name="arrow-left" size={20} color="white" />
                            </TouchableOpacity>

                            {/* Settings / Save Button */}
                            <TouchableOpacity
                                onPress={isEditing ? handleSave : () => Alert.alert('Settings', 'App settings options would appear here.')}
                                style={[
                                    s.actionButton,
                                    { top: insets.top + 10 },
                                    isEditing ? { backgroundColor: '#84cc16' } : { backgroundColor: 'rgba(0,0,0,0.4)', borderColor: 'rgba(255,255,255,0.1)', borderWidth: 1 }
                                ]}
                            >
                                <FontAwesome name={isEditing ? "check" : "gear"} size={20} color={isEditing ? "black" : "white"} />
                            </TouchableOpacity>

                            {/* Farm Info */}
                            <View style={s.farmInfoContainer}>
                                <View style={s.badge}>
                                    <FontAwesome name="home" size={12} color="#84cc16" />
                                    <Text style={s.badgeText}>Farm Profile</Text>
                                </View>

                                {isEditing ? (
                                    <TextInput
                                        value={editForm.name}
                                        onChangeText={(t) => setEditForm({ ...editForm, name: t })}
                                        style={s.farmNameInput}
                                        placeholder="Farm Name"
                                        placeholderTextColor="#6b7280"
                                    />
                                ) : (
                                    <Text style={s.farmName}>{farmData.name}</Text>
                                )}

                                <View style={s.locationRow}>
                                    <FontAwesome name="map-marker" size={14} color="#9ca3af" />
                                    {isEditing ? (
                                        <TextInput
                                            value={editForm.location}
                                            onChangeText={(t) => setEditForm({ ...editForm, location: t })}
                                            style={s.locationInput}
                                            placeholder="Location"
                                            placeholderTextColor="#6b7280"
                                        />
                                    ) : (
                                        <Text style={s.locationText}>{farmData.location}</Text>
                                    )}
                                </View>
                            </View>

                            {isEditing && (
                                <View style={{ position: 'absolute', top: '50%', left: 0, right: 0, alignItems: 'center' }} pointerEvents="none">
                                    <View style={{ backgroundColor: 'rgba(0,0,0,0.6)', padding: 8, borderRadius: 16 }}>
                                        <Text style={{ color: 'white', fontWeight: 'bold' }}>Tap background to change cover</Text>
                                    </View>
                                </View>
                            )}
                        </ImageBackground>
                    </TouchableOpacity>
                </View>

                {/* OWNER INFO CARD */}
                <View style={s.ownerSection}>
                    <View style={s.card}>
                        <View style={s.ownerRow}>
                            <TouchableOpacity
                                onPress={() => handlePhotoChange('avatar')}
                                disabled={!isEditing}
                                style={s.avatar}
                            >
                                {(isEditing ? editForm.avatar : farmData.avatar) ? (
                                    <Image source={{ uri: isEditing ? editForm.avatar : farmData.avatar }} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
                                ) : (
                                    <FontAwesome name="user" size={28} color="#84cc16" />
                                )}
                            </TouchableOpacity>
                            <View style={s.ownerInfo}>
                                <Text style={{ color: '#9ca3af', fontSize: 12, textTransform: 'uppercase', marginBottom: 4 }}>Farm Owner</Text>
                                {isEditing ? (
                                    <TextInput
                                        value={editForm.owner}
                                        onChangeText={(t) => setEditForm({ ...editForm, owner: t })}
                                        style={{ color: 'white', fontSize: 20, fontWeight: 'bold', borderBottomWidth: 1, borderBottomColor: 'white', marginBottom: 4, paddingBottom: 2 }}
                                    />
                                ) : (
                                    <Text style={{ color: 'white', fontSize: 20, fontWeight: 'bold' }}>{farmData.owner}</Text>
                                )}
                                <Text style={{ color: '#9ca3af', fontSize: 14 }}>Established {farmData.established}</Text>
                            </View>

                            <TouchableOpacity
                                onPress={handleEditToggle}
                                style={{
                                    padding: 12,
                                    borderRadius: 9999,
                                    backgroundColor: isEditing ? 'rgba(239, 68, 68, 0.2)' : 'rgba(255, 255, 255, 0.1)',
                                    borderColor: isEditing ? 'rgba(239, 68, 68, 0.5)' : 'rgba(255, 255, 255, 0.05)',
                                    borderWidth: 1
                                }}
                            >
                                <FontAwesome name={isEditing ? "times" : "pencil"} size={16} color={isEditing ? "#ef4444" : "#9ca3af"} />
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>

                {/* FARM STATS */}
                <View style={s.section}>
                    <Text style={s.sectionTitle}>Farm Statistics</Text>
                    <View style={s.statsGrid}>
                        <StatCard icon="map" label="Farm Size"
                            value={isEditing ? undefined : `${farmData.size} ha`}
                            color="#22c55e"
                            isEditing={isEditing}
                            editValue={editForm.size}
                            onChangeText={(t: string) => setEditForm({ ...editForm, size: t })}
                        />
                        <StatCard icon="leaf" label="Active Crops" value={farmData.crops.toString()} color="#84cc16" onPress={() => Alert.alert('Stats', 'Viewing Active Crops')} />
                        <StatCard icon="users" label="Team Members" value={farmData.workers.toString()} color="#3b82f6" onPress={() => router.push('/team')} />
                        <StatCard icon="calendar" label="Years Active" value={(new Date().getFullYear() - parseInt(farmData.established)).toString()} color="#f59e0b" />
                    </View>
                </View>

                {/* QUICK ACTIONS */}
                <View style={s.section}>
                    <Text style={s.sectionTitle}>Quick Settings</Text>
                    <View style={{ gap: 12 }}>
                        <SettingsRow icon="user" label="Edit Profile" color="#3b82f6" onPress={handleEditToggle} />
                        <SettingsRow icon="map-o" label="Farm Boundaries" color="#22c55e" onPress={() => router.push('/profile/boundaries')} />
                        <SettingsRow icon="bell" label="Notifications" color="#f59e0b" onPress={() => router.push('/profile/notifications')} />
                        <SettingsRow icon="lock" label="Privacy & Security" color="#8b5cf6" onPress={() => router.push('/profile/privacy')} />
                    </View>
                </View>

                {/* FARM DETAILS */}
                <View style={s.section}>
                    <Text style={s.sectionTitle}>Farm Information</Text>
                    <View style={s.card}>
                        <InfoRow label="Registration ID" value={farmData.registryId} />
                        <InfoRow
                            label="Soil Type"
                            value={farmData.soil}
                            isEditing={isEditing}
                            editValue={editForm.soil}
                            onChangeText={(t: string) => setEditForm({ ...editForm, soil: t })}
                        />
                        <InfoRow
                            label="Water Source"
                            value={farmData.water}
                            isEditing={isEditing}
                            editValue={editForm.water}
                            onChangeText={(t: string) => setEditForm({ ...editForm, water: t })}
                        />
                        <InfoRow
                            label="Primary Crops"
                            value={farmData.primaryCrops}
                            isEditing={isEditing}
                            editValue={editForm.primaryCrops}
                            onChangeText={(t: string) => setEditForm({ ...editForm, primaryCrops: t })}
                        />
                        <InfoRow
                            label="Certifications"
                            value={farmData.cert}
                            isEditing={isEditing}
                            editValue={editForm.cert}
                            onChangeText={(t: string) => setEditForm({ ...editForm, cert: t })}
                        />
                    </View>
                </View>

                {/* LOGOUT BUTTON */}
                <View style={{ paddingHorizontal: 24, marginBottom: 96 }}>
                    <TouchableOpacity
                        onPress={() => {
                            Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
                                { text: 'Cancel', style: 'cancel' },
                                {
                                    text: 'Sign Out', style: 'destructive', onPress: async () => {
                                        try {
                                            await AsyncStorage.removeItem('token');
                                            router.replace('/auth/login');
                                        } catch (error) {
                                            console.error('Logout failed:', error);
                                        }
                                    }
                                }
                            ]);
                        }}
                        style={s.logoutBtn}
                    >
                        <FontAwesome name="sign-out" size={20} color="#ef4444" />
                        <Text style={{ color: '#f87171', fontWeight: 'bold', fontSize: 18, marginLeft: 8 }}>Sign Out</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

// === SUB COMPONENTS ===

function StatCard({ icon, label, value, color, onPress, isEditing, editValue, onChangeText }: any) {
    const cardWidth = (width - 60) / 2;

    // Standard styles
    const containerStyle = {
        width: cardWidth,
        backgroundColor: isEditing && onChangeText ? 'rgba(0,0,0,0.6)' : 'rgba(0,0,0,0.4)',
        borderColor: isEditing && onChangeText ? 'rgba(132, 204, 22, 0.5)' : 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
        borderRadius: 16,
        padding: 16,
        marginBottom: 12
    };

    return (
        <TouchableOpacity
            onPress={isEditing ? () => { } : onPress}
            activeOpacity={isEditing ? 1 : (onPress ? 0.7 : 1)}
            style={containerStyle}
        >
            <FontAwesome name={icon} size={20} color={color} style={{ marginBottom: 8 }} />
            <Text style={{ color: '#9ca3af', fontSize: 12, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4 }}>{label}</Text>
            {isEditing && onChangeText ? (
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <TextInput
                        value={editValue}
                        onChangeText={onChangeText}
                        style={{ color: 'white', fontSize: 24, fontWeight: 'bold', minWidth: 50, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.3)', padding: 0 }}
                        keyboardType="numeric"
                    />
                    <Text style={{ color: '#9ca3af', marginLeft: 4 }}>ha</Text>
                </View>
            ) : (
                <Text style={{ color: 'white', fontSize: 24, fontWeight: 'bold' }}>{value}</Text>
            )}
        </TouchableOpacity>
    );
}

function SettingsRow({ icon, label, color, onPress }: any) {
    return (
        <TouchableOpacity
            onPress={() => {
                try { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); } catch (e) { }
                onPress();
            }}
            style={{
                backgroundColor: 'rgba(0,0,0,0.4)',
                borderColor: 'rgba(255,255,255,0.1)',
                borderWidth: 1,
                borderRadius: 16,
                padding: 16,
                flexDirection: 'row',
                alignItems: 'center'
            }}
        >
            <View style={{
                backgroundColor: color + '20',
                width: 48,
                height: 48,
                borderRadius: 9999,
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: 16
            }}>
                <FontAwesome name={icon} size={18} color={color} />
            </View>
            <Text style={{ color: 'white', fontWeight: '600', flex: 1 }}>{label}</Text>
            <FontAwesome name="chevron-right" size={14} color="#6b7280" />
        </TouchableOpacity>
    );
}

function InfoRow({ label, value, isEditing, editValue, onChangeText }: any) {
    return (
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', height: 32, marginBottom: 8 }}>
            <Text style={{ color: '#9ca3af', fontSize: 14, flex: 1 }}>{label}</Text>
            {isEditing && onChangeText ? (
                <TextInput
                    value={editValue}
                    onChangeText={onChangeText}
                    style={{
                        color: 'white',
                        fontWeight: '600',
                        textAlign: 'right',
                        flex: 1,
                        borderBottomWidth: 1,
                        borderBottomColor: 'rgba(255,255,255,0.3)',
                        padding: 0
                    }}
                />
            ) : (
                <Text style={{ color: 'white', fontWeight: '600', textAlign: 'right', flex: 1 }}>{value}</Text>
            )}
        </View>
    );
}
