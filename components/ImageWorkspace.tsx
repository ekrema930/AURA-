import React, { useRef, useState } from 'react';
import { Icons } from './Icons';
import { Button, LoadingSpinner } from './UIComponents';
import { GenerationResult } from '../types';

interface WorkspaceProps {
  imagePreview: string | null;
  onImageUpload: (files: FileList) => void;
  onRemoveImage: () => void;
  isLoading: boolean;
  result: GenerationResult | null;
  onGenerate: () => void;
  onImageClick: (src: string) => void;
  isReady: boolean;
}

export const ImageWorkspace: React.FC<WorkspaceProps> = ({
  imagePreview,
  onImageUpload,
  onRemoveImage,
  isLoading,
  result,
  onGenerate,
  onImageClick,
  isReady
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onImageUpload(e.dataTransfer.files);
    }
  };

  const downloadImage = (base64: string, mimeType: string) => {
    const link = document.createElement('a');
    link.href = `data:${mimeType};base64,${base64}`;
    link.download = `hidden-model-edit-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col gap-6 h-full">
      {/* Upload Area */}
      <div 
        className={`
          relative border-2 border-dashed rounded-2xl transition-all duration-300 h-64 flex flex-col items-center justify-center
          ${isDragging 
            ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' 
            : 'border-stone-300 dark:border-stone-600 bg-stone-50 dark:bg-stone-800/50 hover:border-primary-300'
          }
          ${imagePreview ? 'border-solid border-transparent p-0 overflow-hidden bg-black' : 'p-6'}
        `}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {imagePreview ? (
          <>
            <img 
              src={imagePreview} 
              alt="Uploaded" 
              className="w-full h-full object-contain cursor-pointer" 
              onClick={() => onImageClick(imagePreview)}
            />
            <button
              onClick={(e) => { e.stopPropagation(); onRemoveImage(); }}
              className="absolute top-2 right-2 p-2 bg-black/60 text-white rounded-full hover:bg-red-600 transition-colors"
              disabled={isLoading}
            >
              <Icons.X className="w-4 h-4" />
            </button>
            <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 bg-black/60 text-white px-3 py-1 rounded-full text-xs backdrop-blur-sm pointer-events-none">
              الصورة الأصلية
            </div>
          </>
        ) : (
          <>
            <Icons.Upload className="w-12 h-12 text-stone-400 mb-4" />
            <p className="text-stone-600 dark:text-stone-300 font-medium mb-2">ارفع صورة الملابس هنا</p>
            <p className="text-stone-400 text-sm mb-4">أو اسحبها (JPG, PNG)</p>
            <Button 
              variant="secondary" 
              onClick={() => fileInputRef.current?.click()}
              className="text-sm py-2"
            >
              اختار ملف
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => e.target.files && onImageUpload(e.target.files)}
            />
          </>
        )}
      </div>

      {/* Action Button */}
      <Button 
        variant="primary" 
        onClick={onGenerate} 
        disabled={!isReady || isLoading}
        className="w-full py-4 text-lg shadow-xl"
      >
        {isLoading ? 'جاري التحضير...' : 'تحويل الصورة (Generate)'}
      </Button>

      {/* Result Area */}
      <div className="flex-grow min-h-[300px] rounded-2xl bg-stone-100 dark:bg-stone-800/50 border border-stone-200 dark:border-stone-700 flex flex-col items-center justify-center relative overflow-hidden">
        {isLoading ? (
          <LoadingSpinner />
        ) : result ? (
          <div className="w-full h-full p-2 relative group">
            <img 
              src={`data:${result.mimeType};base64,${result.imageData}`} 
              alt="Result" 
              className="w-full h-full object-contain rounded-xl cursor-pointer"
              onClick={() => onImageClick(`data:${result.mimeType};base64,${result.imageData}`)}
            />
             <div className="absolute top-4 left-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => downloadImage(result.imageData, result.mimeType)}
                  className="p-2 bg-white text-stone-900 rounded-full shadow-lg hover:bg-stone-100"
                  title="Download"
                >
                  <Icons.Download className="w-5 h-5" />
                </button>
             </div>
             {result.notes && (
               <div className="absolute bottom-0 left-0 right-0 bg-black/70 backdrop-blur-md text-white p-4 text-sm text-center transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                 {result.notes}
               </div>
             )}
          </div>
        ) : (
          <div className="text-center p-8 text-stone-400">
            <Icons.Sparkles className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p>النتيجة هتظهر هنا</p>
          </div>
        )}
      </div>
    </div>
  );
};