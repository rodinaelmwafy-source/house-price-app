import axios from 'axios';
import type{ PredictionRequest, PredictionResponse } from '../types/prediction';

// الاعتماد على متغير البيئة VITE_API_BASE_URL بدلاً من كتابة الرابط المباشر
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export const predictHousePrice = async (data: PredictionRequest): Promise<PredictionResponse> => {
  const response = await axios.post<PredictionResponse>(`${API_BASE_URL}/predict`, data);
  return response.data;
};