import React, { useState } from 'react';
import { POSE_CATEGORIES, BACKGROUND_COLORS, ARTISTIC_STYLES } from '../constants';
import { Icons } from './Icons';
import { ColorOption } from '../types';

interface ControlsProps {
  selectedPose: string;
  onSelectPose: (pose: string) => void;
  selectedColor: string;
  onSelectColor: (colorName: string) => void;
  selectedStyle: string;
  onSelectStyle: (styleKey: string) => void;
  disabled: boolean;
}

export const FashionControls: React.FC<ControlsProps> = ({
  selectedPose,
  onSelectPose,
  selectedColor,
  onSelectColor,
  selectedStyle,
  onSelectStyle,
  disabled
}) => {
  const [openCategory, setOpenCategory] = useState<string | null>(POSE_CATEGORIES[0].title);

  return (
    <div className="space-y-8 animate-slide-up">
      {/* Poses */}
      <section>
        <h3 className="text-lg font-bold text-stone-800 dark:text-stone-100 mb-3 flex items-center gap-2">
          <span className="bg-primary-100 text-primary-800 text-xs px-2 py-1 rounded-full dark:bg-primary-900 dark:text-primary-100">1</span>
          اختر الوضعية (Pose)
        </h3>
        <div className="space-y-2">
          {POSE_CATEGORIES.map((cat) => (
            <div key={cat.title} className="bg-white dark:bg-stone-800/50 rounded-xl overflow-hidden border border-stone-200 dark:border-stone-700">
              <button
                type="button"
                onClick={() => setOpenCategory(openCategory === cat.title ? null : cat.title)}
                className="w-full flex justify-between items-center p-4 text-right hover:bg-stone-50 dark:hover:bg-stone-700/50 transition-colors"
                disabled={disabled}
              >
                <span className="font-semibold text-stone-700 dark:text-stone-200">{cat.title}</span>
                <Icons.ChevronDown className={`w-5 h-5 transition-transform duration-300 ${openCategory === cat.title ? 'rotate-180' : ''}`} />
              </button>
              
              <div className={`grid transition-all duration-300 ease-in-out ${openCategory === cat.title ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                <div className="overflow-hidden">
                  <div className="p-3 pt-0 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {cat.poses.map((pose) => (
                      <button
                        key={pose.en}
                        type="button"
                        onClick={() => onSelectPose(pose.en)}
                        disabled={disabled}
                        className={`text-right p-3 rounded-lg text-sm font-medium transition-all duration-200 border
                          ${selectedPose === pose.en
                            ? 'bg-primary-800 text-white border-primary-800 shadow-md'
                            : 'bg-stone-50 text-stone-600 border-transparent hover:bg-stone-200 dark:bg-stone-700 dark:text-stone-300 dark:hover:bg-stone-600'
                          }
                        `}
                      >
                        {pose.ar}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Background Color */}
      <section>
        <h3 className="text-lg font-bold text-stone-800 dark:text-stone-100 mb-3 flex items-center gap-2">
          <span className="bg-primary-100 text-primary-800 text-xs px-2 py-1 rounded-full dark:bg-primary-900 dark:text-primary-100">2</span>
          لون الخلفية (Background)
        </h3>
        <div className="grid grid-cols-5 gap-3 p-4 bg-white dark:bg-stone-800/50 rounded-xl border border-stone-200 dark:border-stone-700">
          {BACKGROUND_COLORS.map((color) => {
             const isSelected = selectedColor === color.name;
             const isDark = ['Rich Maroon', 'Deep Navy', 'Charcoal', 'Olive Green', 'Burnt Orange'].includes(color.name);
             return (
              <button
                key={color.name}
                type="button"
                onClick={() => onSelectColor(color.name)}
                disabled={disabled}
                title={color.arName}
                className={`aspect-square rounded-full border-2 flex items-center justify-center transition-all duration-200 hover:scale-110 relative
                  ${isSelected ? 'border-primary-800 scale-110 shadow-lg' : 'border-stone-200 dark:border-stone-600 hover:border-primary-400'}
                `}
                style={{ backgroundColor: color.hex }}
              >
                {isSelected && (
                  <Icons.Check className={`w-5 h-5 ${isDark ? 'text-white' : 'text-stone-900'}`} />
                )}
              </button>
             );
          })}
        </div>
      </section>

      {/* Artistic Style */}
      <section>
        <h3 className="text-lg font-bold text-stone-800 dark:text-stone-100 mb-3 flex items-center gap-2">
          <span className="bg-primary-100 text-primary-800 text-xs px-2 py-1 rounded-full dark:bg-primary-900 dark:text-primary-100">3</span>
          الستايل الفني (Art Style)
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {ARTISTIC_STYLES.map((style) => (
            <button
              key={style.key}
              type="button"
              onClick={() => onSelectStyle(style.key)}
              disabled={disabled}
              className={`p-3 rounded-xl text-sm font-semibold transition-all duration-200 border
                ${selectedStyle === style.key
                  ? 'bg-primary-800 text-white border-primary-800 shadow-md'
                  : 'bg-white text-stone-700 border-stone-200 hover:border-primary-300 dark:bg-stone-800 dark:text-stone-300 dark:border-stone-700'
                }
              `}
            >
              {style.name}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};