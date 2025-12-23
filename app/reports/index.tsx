import { View, Text, ScrollView, TouchableOpacity, Dimensions, ImageBackground } from 'react-native';
import { Stack, router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function ReportsScreen() {
    const stats = {
        totalYield: '2,450 kg',
        revenue: '1.2M FCFA',
        activeCrops: 12,
        completedTasks: 48,
        efficiency: 87
    };

    const recentReports = [
        { id: 1, title: 'Monthly Harvest Report', date: 'Dec 2024', type: 'Yield', icon: 'file-text-o' },
        { id: 2, title: 'Financial Summary Q4', date: 'Oct-Dec 2024', type: 'Finance', icon: 'money' },
        { id: 3, title: 'Task Completion Analysis', date: 'Nov 2024', type: 'Operations', icon: 'check-square-o' },
    ];

    const chartData = [
        { month: 'Jul', value: 85 },
        { month: 'Aug', value: 92 },
        { month: 'Sep', value: 78 },
        { month: 'Oct', value: 95 },
        { month: 'Nov', value: 88 },
        { month: 'Dec', value: 87 },
    ];

    return (
        <View className="flex-1 bg-slate-950">
            <Stack.Screen options={{ headerShown: false }} />
            <StatusBar style="light" />

            {/* BACKGROUND */}
            <ImageBackground
                source={{ uri: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop' }}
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

                    <View className="flex-row items-center space-x-2 mb-3 bg-purple-500/20 self-start px-3 py-1 rounded-full border border-purple-500/30">
                        <FontAwesome name="bar-chart" size={12} color="#a855f7" />
                        <Text className="text-purple-300 text-xs font-bold tracking-wider uppercase">Analytics</Text>
                    </View>

                    <Text className="text-4xl text-white font-light mb-2">
                        Farm <Text className="font-bold text-purple-400">Reports</Text>
                    </Text>
                    <Text className="text-gray-400 text-sm">Track performance and generate insights</Text>
                </View>

                {/* KEY METRICS */}
                <View className="px-6 mb-6">
                    <Text className="text-white text-lg font-bold mb-4">Overview</Text>
                    <View className="flex-row flex-wrap gap-3">
                        <MetricCard icon="leaf" label="Total Yield" value={stats.totalYield} color="#22c55e" />
                        <MetricCard icon="money" label="Revenue" value={stats.revenue} color="#f59e0b" />
                        <MetricCard icon="check-circle" label="Tasks Done" value={stats.completedTasks.toString()} color="#3b82f6" />
                        <MetricCard icon="line-chart" label="Efficiency" value={`${stats.efficiency}%`} color="#8b5cf6" />
                    </View>
                </View>

                {/* PERFORMANCE CHART */}
                <View className="px-6 mb-6">
                    <View className="flex-row justify-between items-center mb-4">
                        <Text className="text-white text-lg font-bold">Performance Trend</Text>
                        <Text className="text-gray-400 text-xs">Last 6 Months</Text>
                    </View>
                    <View className="bg-white/5 border border-white/10 rounded-3xl p-6">
                        <View className="flex-row items-end justify-between h-40">
                            {chartData.map((item, index) => {
                                const height = (item.value / 100) * 140;
                                return (
                                    <View key={index} className="flex-1 items-center">
                                        <View className="w-full px-1">
                                            <View
                                                style={{ height }}
                                                className="bg-purple-500 rounded-t-lg w-full mb-2"
                                            />
                                        </View>
                                        <Text className="text-gray-400 text-xs">{item.month}</Text>
                                    </View>
                                );
                            })}
                        </View>
                    </View>
                </View>

                {/* RECENT REPORTS */}
                <View className="px-6 mb-6">
                    <View className="flex-row justify-between items-center mb-4">
                        <Text className="text-white text-lg font-bold">Recent Reports</Text>
                        <TouchableOpacity>
                            <Text className="text-purple-400 text-sm font-bold">View All</Text>
                        </TouchableOpacity>
                    </View>
                    <View className="space-y-3">
                        {recentReports.map((report) => (
                            <ReportCard key={report.id} report={report} />
                        ))}
                    </View>
                </View>

                {/* GENERATE NEW REPORT */}
                <View className="px-6 mb-24">
                    <Text className="text-white text-lg font-bold mb-4">Generate Report</Text>
                    <View className="space-y-3">
                        <ReportTypeButton icon="bar-chart" label="Yield Analysis" color="#22c55e" />
                        <ReportTypeButton icon="money" label="Financial Summary" color="#f59e0b" />
                        <ReportTypeButton icon="users" label="Team Performance" color="#3b82f6" />
                        <ReportTypeButton icon="calendar" label="Custom Date Range" color="#8b5cf6" />
                    </View>
                </View>
            </ScrollView>
        </View>
    );
}

function MetricCard({ icon, label, value, color }: { icon: any, label: string, value: string, color: string }) {
    const cardWidth = (width - 60) / 2;
    return (
        <View style={{ width: cardWidth }} className="bg-white/5 border border-white/10 rounded-2xl p-4">
            <FontAwesome name={icon} size={18} color={color} style={{ marginBottom: 8 }} />
            <Text className="text-gray-400 text-xs uppercase tracking-wide mb-1">{label}</Text>
            <Text className="text-white text-xl font-bold">{value}</Text>
        </View>
    );
}

function ReportCard({ report }: { report: any }) {
    return (
        <TouchableOpacity className="bg-white/5 border border-white/10 rounded-2xl p-5 active:bg-white/10 flex-row items-center space-x-4">
            <View className="bg-purple-500/20 w-12 h-12 rounded-full items-center justify-center">
                <FontAwesome name={report.icon} size={18} color="#a855f7" />
            </View>
            <View className="flex-1">
                <Text className="text-white font-bold mb-1">{report.title}</Text>
                <View className="flex-row items-center space-x-2">
                    <Text className="text-gray-400 text-xs">{report.date}</Text>
                    <View className="w-1 h-1 bg-gray-600 rounded-full" />
                    <Text className="text-gray-400 text-xs">{report.type}</Text>
                </View>
            </View>
            <FontAwesome name="download" size={16} color="#9ca3af" />
        </TouchableOpacity>
    );
}

function ReportTypeButton({ icon, label, color }: { icon: any, label: string, color: string }) {
    return (
        <TouchableOpacity className="bg-white/5 border border-white/10 rounded-2xl p-5 active:bg-white/10 flex-row items-center justify-between">
            <View className="flex-row items-center space-x-4">
                <View style={{ backgroundColor: `${color}20` }} className="w-12 h-12 rounded-full items-center justify-center">
                    <FontAwesome name={icon} size={20} color={color} />
                </View>
                <Text className="text-white font-bold">{label}</Text>
            </View>
            <FontAwesome name="chevron-right" size={14} color="#6b7280" />
        </TouchableOpacity>
    );
}
