import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PredictionForm } from '../components/predictionForm';
import { predictHousePrice } from '../api/predictionClient';
import type{ PredictionRequest } from '../types/prediction';

export const HomePage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handlePredict = async (data: PredictionRequest) => {
    setLoading(true);
    setError(null);
    try {
      const res = await predictHousePrice(data);
      navigate('/result', { state: { price: res.predicted_price } });
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to communicate with API server. Ensure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <PredictionForm onSubmit={handlePredict} loading={loading} error={error} />
    </div>
  );
};