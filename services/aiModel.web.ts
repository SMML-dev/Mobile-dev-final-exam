// Web implementation for AI Service (No TFLite Support)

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
    async loadModel() {
        console.log("Web Environment: AI Model loading skipped (Simulated Only).");
    }

    async predict(imageUri: string): Promise<AIResult | null> {
        console.warn("Web Environment: AI Prediction is simulated.");
        return null;
    }
}

export const aiModelService = new AIModelService();
