import React from 'react';
import { Link } from 'react-router-dom';

export const NotFoundPage: React.FC = () => (
  <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'Arial, sans-serif' }}>
    <h1>404 - Page Not Found</h1>
    <Link to="/">Return to Home Page</Link>
  </div>
);