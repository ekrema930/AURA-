import React, { useState, useEffect } from 'react';
import { Icons } from './components/Icons';
import { FashionControls } from './components/FashionControls';
import { ImageWorkspace } from './components/ImageWorkspace';
import { ImageModal } from './components/UIComponents';
import { editImage } from './services/geminiService';
import { GenerationResult, ImageFile } from './types';
import { POSE_CATEGORIES } from './constants';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [currentImage, setCurrentImage] = useState<ImageFile | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [result, setResult] = useState<GenerationResult | null>(null);
  
  // Selection State
  const [selectedPose, setSelectedPose] = useState<string>(POSE_CATEGORIES[0].poses[0].en);
  const [selectedColor, setSelectedColor] = useState<string>('Cool Grey');
  const [selectedStyle, setSelectedStyle] = useState<string>('default');
  
  const [isLoading, setIsLoading] = useState(false);
  const [modalSrc, setModalSrc] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Theme Toggle
  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
    }
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  // File Handling
  const handleImageUpload = (files: FileList) => {
    const file = files[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) {
      setError("حجم الصورة كبير جداً. الحد الأقصى 10 ميجا.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setPreviewUrl(result);
      // Extract base64
      const base64Data = result.split(',')[1];
      setCurrentImage({
        data: base64Data,
        mimeType: file.type
      });
      setError(null);
      setResult(null);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    setCurrentImage(null);
    setPreviewUrl(null);
    setResult(null);
  };

  // Generation Logic
  const handleGenerate = async () => {
    if (!currentImage) return;

    setIsLoading(true);
    setError(null);

    try {
      const data = await editImage(
        currentImage,
        selectedPose,
        selectedColor,
        selectedStyle
      );
      setResult(data);
    } catch (err: any) {
      setError(err.message || "حدث خطأ غير متوقع. حاول مرة أخرى.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-cairo">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full bg-white/80 dark:bg-stone-900/80 backdrop-blur-md border-b border-stone-200 dark:border-stone-800">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-primary-800 p-2 rounded-lg text-white">
              <Icons.Shirt className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tight text-primary-800 dark:text-primary-500">الموديل الخفي</h1>
              <p className="text-xs text-stone-500 dark:text-stone-400 font-medium -mt-1">Invisible Model AI</p>
            </div>
          </div>
          
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors text-stone-600 dark:text-stone-300"
          >
            {theme === 'light' ? <Icons.Moon className="w-5 h-5" /> : <Icons.Sun className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto px-4 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-100 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200 rounded-xl flex items-center gap-3 animate-fade-in">
            <Icons.X className="w-5 h-5" />
            <p className="text-sm font-semibold">{error}</p>
          </div>
        )}

        <div className="grid lg:grid-cols-12 gap-8 h-full">
          
          {/* Sidebar Controls (Left on LTR, Right on RTL) */}
          <div className="lg:col-span-4 xl:col-span-3 space-y-6">
            <div className="bg-white dark:bg-stone-900 rounded-2xl p-6 shadow-sm border border-stone-100 dark:border-stone-800 sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto custom-scrollbar">
              <FashionControls 
                selectedPose={selectedPose}
                onSelectPose={setSelectedPose}
                selectedColor={selectedColor}
                onSelectColor={setSelectedColor}
                selectedStyle={selectedStyle}
                onSelectStyle={setSelectedStyle}
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Workspace (Right on LTR, Left on RTL) */}
          <div className="lg:col-span-8 xl:col-span-9">
            <div className="bg-white dark:bg-stone-900 rounded-2xl p-6 shadow-sm border border-stone-100 dark:border-stone-800 h-full min-h-[600px]">
              <ImageWorkspace 
                imagePreview={previewUrl}
                onImageUpload={handleImageUpload}
                onRemoveImage={handleRemoveImage}
                isLoading={isLoading}
                result={result}
                onGenerate={handleGenerate}
                onImageClick={setModalSrc}
                isReady={!!currentImage && !!selectedPose}
              />
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-stone-500 dark:text-stone-600 text-sm border-t border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900">
        <p className="flex items-center justify-center gap-2">
          Powered by Gemini 2.5 Flash Image <Icons.Sparkles className="w-3 h-3" />
        </p>
      </footer>

      {/* Fullscreen Modal */}
      {modalSrc && <ImageModal src={modalSrc} onClose={() => setModalSrc(null)} />}
    </div>
  );
}