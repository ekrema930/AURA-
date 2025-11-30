export interface PoseOption {
  ar: string;
  en: string;
}

export interface PoseCategory {
  title: string;
  poses: PoseOption[];
}

export interface ColorOption {
  name: string;
  arName: string;
  hex: string;
}

export interface StyleOption {
  key: string;
  name: string;
  template?: string;
}

export interface GenerationResult {
  imageData: string;
  mimeType: string;
  notes?: string;
}

export interface ImageFile {
  data: string; // Base64
  mimeType: string;
}