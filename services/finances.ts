import api from './api';

export interface Transaction {
    _id?: string;
    type: 'income' | 'expense';
    amount: number;
    category: string;
    description: string;
    date?: string;
}

export interface FinancialSummary {
    income: number;
    expenses: number;
    transactions: Transaction[];
}

export const financesService = {
    getSummary: async (): Promise<FinancialSummary> => {
        try {
            const response = await api.get('/finances');
            return response.data;
        } catch (error) {
            console.error("Failed to fetch financial summary:", error);
            return { income: 0, expenses: 0, transactions: [] };
        }
    },

    addTransaction: async (data: Transaction) => {
        try {
            const response = await api.post('/finances', data);
            return response.data;
        } catch (error) {
            console.error("Failed to add transaction:", error);
            throw error;
        }
    }
};
