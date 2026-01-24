import React, { useState, useEffect } from 'react';
import { generateNanoImage } from '../services/geminiService';
import { Image as ImageIcon, Loader2 } from 'lucide-react';

type NanoAspectRatio = '1:1' | '3:4' | '4:3' | '9:16' | '16:9';

interface AIImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  prompt: string;
  aspectRatio?: NanoAspectRatio;
  fallbackSrc?: string;
  showDebug?: boolean;
}

export const AIImage: React.FC<AIImageProps> = ({ 
    prompt, 
    aspectRatio = '1:1', 
    fallbackSrc, 
    className, 
    showDebug = false,
    ...props 
}) => {
  const [src, setSrc] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    // Check session storage first
    const cacheKey = `xi-ai-img-${prompt.substring(0, 30)}-${aspectRatio}`;
    try {
        const cached = sessionStorage.getItem(cacheKey);
        if (cached) {
            setSrc(cached);
            return;
        }
    } catch (e) {
        console.warn("Session storage access failed", e);
    }

    let mounted = true;
    const fetchImage = async () => {
       setLoading(true);
       try {
         // Add a small random delay to avoid hitting rate limits instantly if many images load at once
         await new Promise(resolve => setTimeout(resolve, Math.random() * 2000));
         
         // Explicitly cast aspectRatio to ensure type compatibility
         const url = await generateNanoImage(prompt, aspectRatio as NanoAspectRatio);
         
         if (mounted) {
             setSrc(url);
             try {
                sessionStorage.setItem(cacheKey, url);
             } catch (e) {
                 // Storage full
             }
         }
       } catch (err) {
         console.error("Failed to generate image for prompt:", prompt, err);
         if (mounted) setError(true);
       } finally {
         if (mounted) setLoading(false);
       }
    }

    fetchImage();

    return () => { mounted = false; };
  }, [prompt, aspectRatio]);

  if (error && fallbackSrc) {
      return <img src={fallbackSrc} className={className} {...props} />;
  }

  if (loading || !src) {
      return (
          <div className={`bg-gray-100 flex items-center justify-center relative overflow-hidden ${className}`} style={{ minHeight: '100px' }}>
               <div className="absolute inset-0 bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100 animate-pulse"></div>
               <div className="relative z-10 flex flex-col items-center text-gray-400 p-4 text-center">
                  <Loader2 className="animate-spin mb-2 text-xi-green" size={24} />
                  <span className="text-[10px] uppercase tracking-wider font-medium">Generating AI Art...</span>
                  {showDebug && <span className="text-[8px] mt-1 line-clamp-2">{prompt}</span>}
               </div>
          </div>
      );
  }

  return <img src={src} className={className} alt={props.alt || prompt} {...props} />;
}