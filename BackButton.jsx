import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

function BackButton({ className = '' }) {
  const navigate = useNavigate();

  return (
    <button onClick={() => navigate(-1)} className={`p-2 rounded-full hover:bg-gray-200 ${className}`} aria-label="Go back">
      <ArrowLeft size={24} />
    </button>
  );
}

export default BackButton;