import axios from 'axios';
import type { DashboardConfig } from '../types';

const API_BASE_URL = 'http://localhost:3001';

export const ingestionService = {
  uploadFile: async (file: File): Promise<any[]> => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await axios.post(`${API_BASE_URL}/ingestion/upload`, formData);
    return response.data;
  },

  fetchFromApi: async (url: string, headers?: Record<string, string>): Promise<any[]> => {
    const response = await axios.post(`${API_BASE_URL}/ingestion/fetch`, { url, headers });
    return response.data;
  },
};

export const aiService = {
  analyzeData: async (data: any[]): Promise<DashboardConfig> => {
    const response = await axios.post(`${API_BASE_URL}/ai/analyze`, { data });
    return response.data;
  },
};
