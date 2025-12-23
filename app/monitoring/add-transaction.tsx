import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { Stack, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { FontAwesome } from '@expo/vector-icons';
import { financesService } from '../../services/finances';

export default function AddTransactionScreen() {
    const [type, setType] = useState<'income' | 'expense'>('expense');
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState('');
    const [description, setDescription] = useState('');
    const [loading, setLoading] = useState(false);

    const categories = type === 'expense'
        ? ['Seeds', 'Fertilizer', 'Labor', 'Equipment', 'Pesticides', 'Other']
        : ['Harvest Sale', 'Grant', 'Loan', 'Other'];

    const handleSave = async () => {
        if (!amount || !category) {
            Alert.alert('Error', 'Please fill in Amount and Category');
            return;
        }

        try {
            setLoading(true);
            await financesService.addTransaction({
                type,
                amount: parseFloat(amount),
                category,
                description: description || category
            });
            Alert.alert('Success', 'Transaction logged successfully');
            router.back();
        } catch (error) {
            Alert.alert('Error', 'Failed to save transaction');
        } finally {
            setLoading(false);
        }
    };

    return (
        <View className="flex-1 bg-slate-950">
            <Stack.Screen options={{ title: 'Log Transaction', headerStyle: { backgroundColor: '#020617' }, headerTintColor: '#fff', headerBackTitle: '' }} />
            <StatusBar style="light" />

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} className="flex-1">
                <ScrollView className="flex-1 px-6 pt-6">

                    {/* Type Selector */}
                    <View className="flex-row bg-white/10 p-1 rounded-xl mb-8">
                        <TouchableOpacity
                            onPress={() => setType('expense')}
                            className={`flex-1 py-3 rounded-lg items-center ${type === 'expense' ? 'bg-rose-500' : ''}`}
                        >
                            <Text className={`font-bold ${type === 'expense' ? 'text-white' : 'text-gray-400'}`}>Expense</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={() => setType('income')}
                            className={`flex-1 py-3 rounded-lg items-center ${type === 'income' ? 'bg-emerald-500' : ''}`}
                        >
                            <Text className={`font-bold ${type === 'income' ? 'text-white' : 'text-gray-400'}`}>Income</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Amount Input */}
                    <View className="mb-6">
                        <Text className="text-gray-400 mb-2 font-bold">Amount (CFA)</Text>
                        <TextInput
                            className="bg-white/5 border border-white/10 rounded-xl p-4 text-white text-3xl font-bold"
                            placeholder="0"
                            placeholderTextColor="#4b5563"
                            keyboardType="numeric"
                            value={amount}
                            onChangeText={setAmount}
                        />
                    </View>

                    {/* Category Selector */}
                    <View className="mb-6">
                        <Text className="text-gray-400 mb-2 font-bold">Category</Text>
                        <View className="flex-row flex-wrap gap-2">
                            {categories.map(cat => (
                                <TouchableOpacity
                                    key={cat}
                                    onPress={() => setCategory(cat)}
                                    className={`px-4 py-2 rounded-full border ${category === cat ? (type === 'income' ? 'bg-emerald-500 border-emerald-500' : 'bg-rose-500 border-rose-500') : 'bg-white/5 border-white/10'}`}
                                >
                                    <Text className={`font-semibold ${category === cat ? 'text-white' : 'text-gray-400'}`}>{cat}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    {/* Description Input */}
                    <View className="mb-8">
                        <Text className="text-gray-400 mb-2 font-bold">Notes (Optional)</Text>
                        <TextInput
                            className="bg-white/5 border border-white/10 rounded-xl p-4 text-white"
                            placeholder="Details about this transaction..."
                            placeholderTextColor="#4b5563"
                            value={description}
                            onChangeText={setDescription}
                            multiline
                        />
                    </View>

                    {/* Submit Button */}
                    <TouchableOpacity
                        onPress={handleSave}
                        disabled={loading}
                        className={`py-4 rounded-xl items-center mb-10 ${type === 'income' ? 'bg-emerald-500' : 'bg-rose-500'}`}
                    >
                        {loading ? (
                            <Text className="text-white font-bold text-lg">Saving...</Text>
                        ) : (
                            <Text className="text-white font-bold text-lg">Save Transaction</Text>
                        )}
                    </TouchableOpacity>

                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
}
