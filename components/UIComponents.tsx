import React, { useEffect } from 'react';
import { Icons } from './Icons';

export const LoadingSpinner = () => (
  <div className="flex flex-col items-center justify-center p-8 space-y-4">
    <div className="relative w-20 h-20">
      <div className="absolute top-0 left-0 w-full h-full border-4 border-stone-200 dark:border-stone-700 rounded-full"></div>
      <div className="absolute top-0 left-0 w-full h-full border-4 border-primary-800 rounded-full animate-spin border-t-transparent"></div>
    </div>
    <div className="text-center">
      <h3 className="text-lg font-bold text-primary-800 dark:text-primary-400">جاري المعالجة...</h3>
      <p className="text-sm text-stone-500 dark:text-stone-400">الذكاء الاصطناعي بيظبط الموديل</p>
    </div>
  </div>
);

interface ModalProps {
  src: string;
  onClose: () => void;
}

export const ImageModal: React.FC<ModalProps> = ({ src, onClose }) => {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/90 backdrop-blur-sm animate-fade-in" onClick={onClose}>
      <div className="relative max-w-7xl w-full h-full flex items-center justify-center p-4">
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 p-2 bg-white/20 hover:bg-white/40 rounded-full text-white transition-colors"
        >
          <Icons.X className="w-8 h-8" />
        </button>
        <img 
          src={src} 
          alt="Full screen preview" 
          className="max-w-full max-h-full object-contain rounded-lg shadow-2xl animate-scale-in"
          onClick={(e) => e.stopPropagation()}
        />
      </div>
    </div>
  );
};

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' }> = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  disabled,
  ...props 
}) => {
  const baseStyles = "px-6 py-3 rounded-xl font-bold transition-all duration-200 transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none";
  const variants = {
    primary: "bg-primary-800 text-white hover:bg-primary-700 shadow-lg shadow-primary-900/20",
    secondary: "bg-stone-200 text-stone-800 hover:bg-stone-300 dark:bg-stone-700 dark:text-stone-200 dark:hover:bg-stone-600"
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} disabled={disabled} {...props}>
      {children}
    </button>
  );
};