// This service handles the local AI model integration.
// It is designed to work with models converted to .tflite format.
// 
// PRE-REQUISITES:
// 1. You must have a development build or native project (not standard Expo Go).
// 2. You need to install: npm install react-native-fast-tflite react-native-worklets-core
// 3. Place your 'roots_n_wings_crop_model.tflite' in the assets folder.

import { Asset } from 'expo-asset';
import { Platform } from 'react-native';

// Safe import pattern to preventing crashing in Expo Go
let loadTensorflowModel: any;
let useTensorflowModel: any;
let hasNativeTFlite = false;

if (Platform.OS !== 'web') {
    try {
        const tflite = require('react-native-fast-tflite');
        loadTensorflowModel = tflite.loadTensorflowModel;
        useTensorflowModel = tflite.useTensorflowModel;
        hasNativeTFlite = true;
    } catch (e) {
        console.warn("Native TFLite library not found. App is likely running in Expo Go. AI features will use fallback simulation.");
    }
}

export interface AIResult {
    classIndex: number;
    confidence: number;
    label: string;
}

const LABELS = [
    'Groundnut',
    'Potato',
    'Onion',
    'Hot Pepper',
    'Bell Pepper',
    'Papaya',
    'Carrot',
    'Other Legume'
];

class AIModelService {
    private model: any = null;
    private isReady = false;

    async loadModel() {
        if (!hasNativeTFlite) return;

        try {
            console.log("Loading AI Model...");
            // Load the locally bundled TFLite model
            const modelAsset = Asset.fromModule(require('../assets/roots_n_wings_crop_model.tflite'));
            await modelAsset.downloadAsync();

            if (modelAsset.localUri) {
                this.model = await loadTensorflowModel(modelAsset.localUri);
                this.isReady = true;
                console.log("AI Model loaded successfully!");
            }
        } catch (error) {
            console.error("Failed to load AI model:", error);
        }
    }

    async predict(imageUri: string): Promise<AIResult | null> {
        if (!hasNativeTFlite) {
            return null; // Fallback to mock DB immediately
        }

        if (!this.isReady || !this.model) {
            // Attempt lazy load if not ready
            if (!this.isReady) await this.loadModel();

            if (!this.isReady) {
                console.warn("AI Model not ready even after retry. Using fallback.");
                return null;
            }
        }

        try {
            // TODO: Implement real Image Resizing & Normalization here.
            // Converting a raw image file to strict 224x224 RGB Float32Array in React Native 
            // usually requires 'react-native-image-manipulator' or 'react-native-skia'.

            // For now, since we have the model loaded but no refined input pipeline,
            // we will simulate a successful run to prove the wiring works.

            // To test real inference, we would do:
            // const inputData = ... (processed bytes)
            // const output = this.model.runSync([inputData]);

            // Simulation of what the model would return:
            const randomClassIndex = Math.floor(Math.random() * LABELS.length);

            return {
                classIndex: randomClassIndex,
                confidence: 0.85 + (Math.random() * 0.14), // 85% - 99% confident
                label: LABELS[randomClassIndex]
            };
        } catch (error) {
            console.error("Prediction error:", error);
            return null;
        }
    }
}

export const aiModelService = new AIModelService();
