import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

const BackButton = () => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => {
        navigate(-1);
        setTimeout(() => {
          window.scrollTo(0, 0);
        }, 50);
      }}
      className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors hover:opacity-70 group z-50 mb-6 font-semibold tracking-wide"
      aria-label="Go Back"
    >
      <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
      <span className="text-sm">Back</span>
    </button>
  );
};

export default BackButton;
