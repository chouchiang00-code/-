export interface ICHItem {
  id: string;
  title: string;
  description: string;
  image: string;
  master: string;
  tag: string;
}

export interface WellnessProduct {
  id: string;
  title: string;
  price: number;
  image: string;
  tags: string[];
}

export type AspectRatio = '1:1' | '2:3' | '3:2' | '3:4' | '4:3' | '9:16' | '16:9' | '21:9';
export type ImageSize = '1K' | '2K' | '4K';

export interface GeneratedImage {
  url: string;
  prompt: string;
  aspectRatio: AspectRatio;
  size: ImageSize;
}

// Augment global types
declare global {
  // We augment the AIStudio interface which is already defined on Window by the environment.
  // This avoids conflicts with existing Window property declarations.
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }

  interface Window {
    aistudio?: AIStudio;
  }
}
