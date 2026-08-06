import React, { useState } from 'react';
import type{ PredictionRequest } from '../types/prediction';
import locationsData from '../data/locations.json';

interface Props {
  onSubmit: (data: PredictionRequest) => void;
  loading: boolean;
  error: string | null;
}

export const PredictionForm: React.FC<Props> = ({ onSubmit, loading, error }) => {
  const [formData, setFormData] = useState<PredictionRequest>({
    location: locationsData[0] || 'other',
    carpet_area_sqft: 1000,
    floor_num: 2,
    bathroom: 2,
    balcony: 1,
    furnishing: 'Furnished',
    transaction: 'Resale',
    ownership: 'Freehold',
    facing: 'East',
  });

  const [validationError, setValidationError] = useState<string>('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    let parsedValue: string | number = value;
    if (['carpet_area_sqft', 'floor_num', 'bathroom', 'balcony'].includes(name)) {
      const num = Number(value);
      parsedValue = num < 0 ? 0 : num;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: parsedValue,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.carpet_area_sqft <= 0) {
      setValidationError('Carpet area must be greater than 0.');
      return;
    }
    setValidationError('');
    onSubmit(formData);
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '10px 12px',
    borderRadius: '8px',
    border: '1px solid #cbd5e1',
    fontSize: '14px',
    boxSizing: 'border-box',
    backgroundColor: '#f8fafc',
    color: '#0f172a',
    marginTop: '4px',
  };

  const labelStyle: React.CSSProperties = {
    display: 'block',
    fontSize: '13px',
    fontWeight: '600',
    color: '#334155',
    textAlign: 'center',
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 15px', fontFamily: 'system-ui, sans-serif' }}>
      <form onSubmit={handleSubmit} style={{ maxWidth: '520px', width: '100%', backgroundColor: '#ffffff', padding: '36px', borderRadius: '20px', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <h2 style={{ fontSize: '26px', fontWeight: '800', color: '#0f172a', margin: '0 0 6px 0' }}>🏠 House Price Predictor</h2>
          <p style={{ fontSize: '14px', color: '#64748b', margin: 0 }}>Enter property details to estimate market valuation</p>
        </div>

        {(validationError || error) && (
          <div style={{ padding: '12px', backgroundColor: '#fef2f2', border: '1px solid #fecaca', color: '#991b1b', borderRadius: '8px', fontSize: '13px', textAlign: 'center', marginBottom: '16px' }}>
            {validationError || error}
          </div>
        )}

        <div style={{ marginBottom: '14px' }}>
          <label style={labelStyle}>Location</label>
          <select name="location" value={formData.location} onChange={handleChange} style={inputStyle}>
            {locationsData.map((loc: string) => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: '14px' }}>
          <label style={labelStyle}>Carpet Area (sqft)</label>
          <input type="number" name="carpet_area_sqft" min="1" value={formData.carpet_area_sqft} onChange={handleChange} style={inputStyle} required />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '14px' }}>
          <div>
            <label style={labelStyle}>Floor Number</label>
            <input type="number" name="floor_num" min="0" value={formData.floor_num} onChange={handleChange} style={inputStyle} required />
          </div>
          <div>
            <label style={labelStyle}>Bathrooms</label>
            <input type="number" name="bathroom" min="0" value={formData.bathroom} onChange={handleChange} style={inputStyle} required />
          </div>
        </div>

        <div style={{ marginBottom: '14px' }}>
          <label style={labelStyle}>Balconies</label>
          <input type="number" name="balcony" min="0" value={formData.balcony} onChange={handleChange} style={inputStyle} required />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '14px' }}>
          <div>
            <label style={labelStyle}>Furnishing</label>
            <select name="furnishing" value={formData.furnishing} onChange={handleChange} style={inputStyle}>
              <option value="Furnished">Furnished</option>
              <option value="Semi-Furnished">Semi-Furnished</option>
              <option value="Unfurnished">Unfurnished</option>
            </select>
          </div>
          <div>
            <label style={labelStyle}>Transaction</label>
            <select name="transaction" value={formData.transaction} onChange={handleChange} style={inputStyle}>
              <option value="Resale">Resale</option>
              <option value="New Property">New Property</option>
            </select>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
          <div>
            <label style={labelStyle}>Ownership</label>
            <select name="ownership" value={formData.ownership} onChange={handleChange} style={inputStyle}>
              <option value="Freehold">Freehold</option>
              <option value="Leasehold">Leasehold</option>
              <option value="Power of Attorney">Power of Attorney</option>
              <option value="Co-operative Society">Co-operative Society</option>
            </select>
          </div>
          <div>
            <label style={labelStyle}>Facing Direction</label>
            <select name="facing" value={formData.facing} onChange={handleChange} style={inputStyle}>
              <option value="East">East</option>
              <option value="North">North</option>
              <option value="West">West</option>
              <option value="South">South</option>
              <option value="North-East">North-East</option>
              <option value="South-East">South-East</option>
              <option value="North-West">North-West</option>
              <option value="South-West">South-West</option>
            </select>
          </div>
        </div>

        <button type="submit" disabled={loading} style={{ width: '100%', padding: '12px', backgroundColor: loading ? '#64748b' : '#2563eb', color: '#ffffff', border: 'none', borderRadius: '10px', fontSize: '15px', fontWeight: '700', cursor: loading ? 'not-allowed' : 'pointer', boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)' }}>
          {loading ? 'Calculating Estimate...' : 'Get Price Prediction'}
        </button>
      </form>
    </div>
  );
};