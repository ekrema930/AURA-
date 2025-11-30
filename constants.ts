import { ColorOption, PoseCategory, StyleOption } from './types';

export const POSE_CATEGORIES: PoseCategory[] = [
  {
    title: 'رسمي وأنيق (Formal)',
    poses: [
      { ar: 'مشية موديل واثقة', en: 'a confident walking pose' },
      { ar: 'وقفة تصوير شيك', en: 'an elegant and poised standing pose' },
      { ar: 'وقفة راقية (إيد عـ الوسط)', en: 'a sophisticated pose with one hand on the hip' },
    ]
  },
  {
    title: 'رياضي (Sporty)',
    poses: [
      { ar: 'لقطة جري رياضي', en: 'a powerful running motion' },
      { ar: 'قفزة ديناميكية', en: 'a dynamic mid-air jumping pose' },
      { ar: 'إطالة بعد التمرين', en: 'a powerful post-workout stretching pose' },
    ]
  },
  {
    title: 'كاجوال (Casual)',
    poses: [
      { ar: 'حركة عائمة ومريحة', en: 'a relaxed floating pose, suggesting ease' },
      { ar: 'ساندة على حيطة', en: 'leaning against an invisible wall with crossed arms' },
      { ar: 'قاعدة في الهوا', en: 'casually sitting on an invisible stool' },
    ]
  },
  {
    title: 'فساتين (Dresses)',
    poses: [
      { ar: 'لفة فستان رشيقة', en: 'a graceful twirling motion, with the fabric flowing out' },
      { ar: 'مشية فخمة', en: 'a sweeping, majestic walking pose' },
    ]
  }
];

export const BACKGROUND_COLORS: ColorOption[] = [
  { name: 'White', arName: 'أبيض', hex: '#ffffff' },
  { name: 'Warm Beige', arName: 'بيج دافئ', hex: '#eaddd7' },
  { name: 'Cool Grey', arName: 'رمادي بارد', hex: '#d1d5db' },
  { name: 'Soft Pink', arName: 'وردي ناعم', hex: '#fbcfe8' },
  { name: 'Olive Green', arName: 'أخضر زيتوني', hex: '#6b705c' },
  { name: 'Burnt Orange', arName: 'برتقالي محروق', hex: '#d97706' },
  { name: 'Rich Maroon', arName: 'أحمر داكن', hex: '#883a3a' },
  { name: 'Deep Navy', arName: 'أزرق كحلي', hex: '#2b2d42' },
  { name: 'Charcoal', arName: 'فحمي داكن', hex: '#374151' }
];

export const ARTISTIC_STYLES: StyleOption[] = [
  { key: 'default', name: 'عادي (Default)' },
  { key: 'cinematic', name: 'سينمائي (Cinematic)', template: "A stunning, high-fashion product photograph... Dramatic, cinematic lighting from the upper right..." },
  { key: 'ethereal', name: 'أثيري (Ethereal)', template: "A highly detailed, ethereal, high-fashion studio shot... bathed in soft, diffused, high-key overhead lighting..." },
  { key: 'minimalist', name: 'بسيط (Minimalist)', template: "A high-key, minimalist studio product photograph... Soft, diffused professional studio lighting..." },
  { key: 'street', name: 'ستريت ستايل (Street)', template: "Dramatic, high-contrast, directional natural light... casting intricate, sharp, elongated shadow patterns..." }
];

export const BACKGROUND_PROMPTS: Record<string, string> = {
  'White': "a seamless, pure white studio background",
  'Warm Beige': "a seamless, warm beige studio background",
  'Cool Grey': "a seamless, gradient cool grey studio background",
  'Soft Pink': "a seamless, soft pastel pink studio background",
  'Sky Blue': "a seamless, light sky blue studio background",
  'Olive Green': "a seamless, muted olive green studio background",
  'Burnt Orange': "a seamless, warm burnt orange studio background",
  'Rich Maroon': "a seamless, rich maroon studio background",
  'Deep Navy': "a seamless, deep navy blue studio background",
  'Charcoal': "a seamless, dark charcoal grey studio background"
};