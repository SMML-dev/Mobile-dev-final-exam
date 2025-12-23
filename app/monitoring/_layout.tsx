import { Stack } from 'expo-router';

export default function MonitoringLayout() {
    return (
        <Stack>
            <Stack.Screen name="index" options={{ headerShown: false, title: 'Monitoring' }} />
            <Stack.Screen name="add-transaction" options={{ title: 'Log Transaction' }} />
        </Stack>
    );
}
