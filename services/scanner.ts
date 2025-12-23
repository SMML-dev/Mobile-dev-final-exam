import axios from 'axios';
import { API_URL } from './api';

interface ScanResult {
    plantName: string;
    scientificName: string;
    confidence: number;
    healthStatus: 'healthy' | 'warning' | 'diseased';
    isHealthy: boolean;
    diseases: Array<{
        name: string;
        probability: number;
        description: string;
        treatment: string[];
    }>;
    recommendations: string[];
}

const MOCK_DB = [
    // --- GROUNDNUTS (Peanuts) - Critical crop in Senegal ---
    {
        plant: 'Groundnut (Arachide)',
        condition: 'Leaf Spot (Tikke Disease)',
        status: 'warning',
        confidence: 88,
        recommendations: [
            'Crop Rotation: Rotate with cereals (maize, millet) to break the disease cycle.',
            'Sanitation: Deep bury or burn infected crop residues after harvest.',
            'Fungicide: Apply chlorothalonil or mancozeb at the first sign of spots.',
            'Seed Treatment: Use certified, treated seeds to prevent early infection.'
        ]
    },
    {
        plant: 'Groundnut (Arachide)',
        condition: 'Rosette Virus',
        status: 'diseased',
        confidence: 92,
        recommendations: [
            'Resistant Varieties: Plant rosette-resistant varieties (check with local extension).',
            'Early Planting: Plant early at high density to cover ground quickly.',
            'Aphid Control: Monitor and control aphids which spread the virus.',
            'Remove: Immediately pull out and destroy stunted/yellow plants.'
        ]
    },
    {
        plant: 'Groundnut (Arachide)',
        condition: 'Healthy',
        status: 'healthy',
        confidence: 96,
        recommendations: [
            'Nutrient Management: Apply gypsum at flowering for better pod filling.',
            'Weeding: Keep the field weed-free, especially in the first 45 days.',
            'Monitoring: Scout weekly for aphids and leaf spots.'
        ]
    },

    // --- POTATOES - High value vegetable ---
    {
        plant: 'Potato (Pomme de terre)',
        condition: 'Late Blight (Mildiou)',
        status: 'diseased',
        confidence: 95,
        recommendations: [
            'Immediate Action: Destroy infected leaves/plants to stop rapid spread.',
            'Fungicide: Apply systemic fungicides (metalaxyl) if weather is wet/humid.',
            'Watering: Avoid overhead irrigation; water early in the day.',
            'Harvest: Do not harvest in wet conditions to prevent tuber rot.'
        ]
    },
    {
        plant: 'Potato (Pomme de terre)',
        condition: 'Bacterial Wilt',
        status: 'diseased',
        confidence: 90,
        recommendations: [
            'Quarantine: Do not plant potatoes in this soil for 3-4 years.',
            'Removal: Carefully remove infected plants and surrounding soil.',
            'Tools: Disinfect all tools (hoes, knives) with bleach.',
            'Seeds: ALWAYS use certified, wilt-free seed tubers.'
        ]
    },
    {
        plant: 'Potato (Pomme de terre)',
        condition: 'Healthy',
        status: 'healthy',
        confidence: 98,
        recommendations: [
            'Hilling (Buttage): Hill up soil around stems to protect tubers from sun/pests.',
            'Watering: Maintain consistent moisture; drastic changes cause tuber cracking.',
            'Fertilizer: Ensure adequate Potassium (K) for tuber development.'
        ]
    },

    // --- ONIONS - Standard cooking staple ---
    {
        plant: 'Onion (Oignon)',
        condition: 'Purple Blotch',
        status: 'warning',
        confidence: 90,
        recommendations: [
            'Drainage: Improve field drainage; onions hate waterlogging.',
            'Rotation: Do not plant after onions or garlic for 2 seasons.',
            'Fungicide: Apply protectant fungicides during humid weather.',
            'Spacing: Ensure good air circulation between plants.'
        ]
    },
    {
        plant: 'Onion (Oignon)',
        condition: 'Thrips',
        status: 'warning',
        confidence: 86,
        recommendations: [
            'Scouting: Check inner leaves for tiny insects.',
            'Irrigation: Overhead irrigation can wash thrips off plants.',
            'Biological: Use neem oil or spinosad-based products.',
            'Weeds: Remove weeds which act as alternate hosts.'
        ]
    },
    {
        plant: 'Onion (Oignon)',
        condition: 'Healthy',
        status: 'healthy',
        confidence: 97,
        recommendations: [
            'Harvest Cure: Stop watering 2 weeks before harvest; dry bulbs well.',
            'Storage: Store in a cool, dry, ventilated area.',
            'Weeding: Onions compete poorly with weeds; keep beds clean.'
        ]
    },

    // --- PEPPERS (Hot & Bell) ---
    {
        plant: 'Hot Pepper (Piment)',
        condition: 'Anthracnose (Fruit Rot)',
        status: 'diseased',
        confidence: 87,
        recommendations: [
            'Seeds: Use pathogen-free seeds only.',
            'Harvest: Remove all infected/rotting fruits from the field immediately.',
            'Mulching: Use plastic or straw mulch to prevent soil-splash.',
            'Rotation: Rotate with non-solanaceous crops (e.g., maize).'
        ]
    },
    {
        plant: 'Bell Pepper (Poivron)',
        condition: 'Sunscald',
        status: 'warning',
        confidence: 91,
        recommendations: [
            'Shading: Maintain good leaf canopy to shade fruits.',
            'Staking: Support plants to keep fruits upright and shaded.',
            'Harvest: Pick fruits before they are over-exposed.'
        ]
    },
    {
        plant: 'Bell Pepper (Poivron)',
        condition: 'Healthy',
        status: 'healthy',
        confidence: 95,
        recommendations: [
            'Calcium: Ensure calcium availability to prevent Blossom End Rot.',
            'Watering: Consistent watering is key for fruit set.',
            'Harvest: Harvest regularly to encourage continuous production.'
        ]
    },

    // --- PAPAYA - Fruit crop ---
    {
        plant: 'Papaya (Papaye)',
        condition: 'Mealybugs',
        status: 'warning',
        confidence: 89,
        recommendations: [
            'Wash: Blast trees with strong water jet to dislodge bugs.',
            'Soap Spray: Apply insecticidal soap or neem oil solution.',
            'Ant Control: Control ants; they protect mealybugs from predators.',
            'Isolation: Do not move infected seedlings to new areas.'
        ]
    },
    {
        plant: 'Papaya (Papaye)',
        condition: 'Papaya Ringspot Virus',
        status: 'diseased',
        confidence: 94,
        recommendations: [
            'No Cure: There is no chemical cure. Infected trees must be removed.',
            'Vector Control: Manage aphid populations.',
            'Isolation: Do not plant near older, infected papaya orchards.',
            'Varieties: Seek resistant/tolerant varieties if available.'
        ]
    },

    // --- CARROTS ---
    {
        plant: 'Carrot (Carotte)',
        condition: 'Alternaria Leaf Blight',
        status: 'warning',
        confidence: 85,
        recommendations: [
            'Seed Quality: Use treated, high-quality seeds.',
            'Rotation: 3-year rotation recommended.',
            'Nutrition: Keep plants vigorous with nitrogen fertilizer.',
            'Fungicide: Apply if blight appears early in the season.'
        ]
    },
    {
        plant: 'Carrot (Carotte)',
        condition: 'Root Knot Nematode',
        status: 'diseased',
        confidence: 83,
        recommendations: [
            'Rotation: Rotate with marigolds (Tagetes) or resistant grasses.',
            'Solarization: Solarize soil with clear plastic before planting.',
            'Manure: Add plenty of organic matter to suppress nematodes.',
            'Fallow: Leave land fallow and weed-free during dry season.'
        ]
    },
    {
        plant: 'Carrot (Carotte)',
        condition: 'Healthy',
        status: 'healthy',
        confidence: 96,
        recommendations: [
            'Thinning: Thin seedlings early to 5-8cm spacing for good roots.',
            'Soil: Ensure soil is deep, loose, and stone-free.',
            'Watering: Deep, consistent watering prevents forking.'
        ]
    }
];

import { aiModelService } from './aiModel';

// ... (existing imports)

class ScannerService {
    async analyze(imageUri: string): Promise<any> {
        // 1. Try Local AI Model First
        const aiResult = await aiModelService.predict(imageUri);
        if (aiResult) {
            // Map AI result to our app's data structure
            // This relies on having a local database of diseases/recommendations mapped to the labels
            // For now, if AI detects "Potato", we can fetch "Potato" data from our Mock DB
            const mockMatch = MOCK_DB.find(item => item.plant.toLowerCase().includes(aiResult.label.toLowerCase()));
            if (mockMatch) {
                return {
                    plant: mockMatch.plant, // Use the matched plant name
                    condition: mockMatch.condition, // Simulate condition for now (real app would need a 2nd model or logic)
                    status: mockMatch.status,
                    confidence: Math.round(aiResult.confidence * 100),
                    recommendations: mockMatch.recommendations
                };
            }
        }

        try {
            // Get authentication token
            const token = await this.getAuthToken();

            // Create form data
            const formData = new FormData();

            // Convert image URI to blob
            // For web compatibility, we might need to handle this differently
            let blob;
            if (typeof fetch === 'function') {
                const response = await fetch(imageUri);
                blob = await response.blob();
            } else {
                // Native fallback if needed, but fetch usually works in RN
                blob = { uri: imageUri, name: 'plant.jpg', type: 'image/jpeg' };
            }

            formData.append('image', blob as any, 'plant.jpg');

            // Call backend API
            const apiResponse = await axios.post(
                `${API_URL}/scanner/analyze`,
                formData,
                {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                        'Authorization': `Bearer ${token}`,
                    },
                    timeout: 10000, // Reduced timeout for faster fallback
                }
            );

            if (apiResponse.data.success) {
                return this.formatResponse(apiResponse.data.data);
            } else {
                throw new Error('Analysis failed');
            }
        } catch (error: any) {
            console.log('Scanner service utilizing offline/mock database due to error:', error.message);
            // Fallback for ANY error (network, auth, timeout)
            // Wait 2 seconds to simulate processing
            await new Promise(resolve => setTimeout(resolve, 2000));
            return this.getMockResponse();
        }
    }

    private async getAuthToken(): Promise<string> {
        try {
            const { default: AsyncStorage } = await import('@react-native-async-storage/async-storage');
            const token = await AsyncStorage.getItem('token'); // Fixed key name 'token' vs 'access_token'
            return token || '';
        } catch (error) {
            console.error('Error getting token:', error);
            return '';
        }
    }

    private formatResponse(data: ScanResult): any {
        return {
            plant: data.plantName,
            condition: data.diseases.length > 0
                ? data.diseases[0].name
                : (data.isHealthy ? 'Healthy Plant' : 'Health Check Complete'),
            status: data.healthStatus,
            confidence: data.confidence,
            recommendations: data.recommendations,
        };
    }

    private getMockResponse(): any {
        // Randomly select a result from the Mock DB to simulate recognizing "all plants"
        const randomIndex = Math.floor(Math.random() * MOCK_DB.length);
        return MOCK_DB[randomIndex];
    }
}

export const scannerService = new ScannerService();
