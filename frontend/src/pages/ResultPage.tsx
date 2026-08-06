import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export const ResultPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const price = location.state?.price;

  const formatPrice = (val: number) => {
    if (!val) return 'N/A';
    if (val >= 1e7) {
      return `${(val / 1e7).toFixed(2)} Cr ₹`;
    } else if (val >= 1e5) {
      return `${(val / 1e5).toFixed(2)} Lac ₹`;
    }
    return `${val.toLocaleString()} ₹`;
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', fontFamily: 'system-ui, sans-serif' }}>
      <div style={{ maxWidth: '480px', width: '100%', backgroundColor: '#ffffff', textAlign: 'center', padding: '40px 32px', borderRadius: '20px', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)' }}>
        <h2 style={{ color: '#0f172a', fontSize: '22px', fontWeight: '800', margin: '0 0 16px 0' }}>Estimated Property Price</h2>
        
        {price !== undefined ? (
          <div style={{ margin: '20px 0' }}>
            <div style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '14px', padding: '24px', marginBottom: '12px' }}>
              <span style={{ fontSize: '12px', color: '#166534', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Predicted Valuation</span>
              <h1 style={{ color: '#15803d', fontSize: '38px', fontWeight: '800', margin: '8px 0 0 0' }}>{formatPrice(price)}</h1>
            </div>
            <p style={{ color: '#64748b', fontSize: '13px', margin: 0 }}>Exact amount: {Math.round(price).toLocaleString()} INR</p>
          </div>
        ) : (
          <p style={{ color: '#ef4444', margin: '20px 0' }}>No prediction result found. Please submit the form first.</p>
        )}

        <button onClick={() => navigate('/')} style={{ width: '100%', marginTop: '16px', padding: '12px', backgroundColor: '#2563eb', color: '#ffffff', border: 'none', borderRadius: '10px', fontSize: '14px', fontWeight: '700', cursor: 'pointer', boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)' }}>
          Predict Another House
        </button>
      </div>
    </div>
  );
};