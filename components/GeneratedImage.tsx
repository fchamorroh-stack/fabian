
import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';

interface GeneratedImageProps {
  prompt: string;
  fallback: string;
  alt: string;
  className?: string;
}

const GeneratedImage: React.FC<GeneratedImageProps> = ({ prompt, fallback, alt, className }) => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const generateImage = async () => {
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash-image',
          contents: {
            parts: [{ text: prompt }]
          },
          config: {
            imageConfig: {
              aspectRatio: "1:1"
            }
          }
        });

        const imagePart = response.candidates[0].content.parts.find(p => p.inlineData);
        if (imagePart?.inlineData) {
          setImageUrl(`data:${imagePart.inlineData.mimeType};base64,${imagePart.inlineData.data}`);
        } else {
          setImageUrl(fallback);
        }
      } catch (error) {
        console.error("Error generating product image:", error);
        setImageUrl(fallback);
      } finally {
        setLoading(false);
      }
    };

    generateImage();
  }, [prompt, fallback]);

  if (loading) {
    return (
      <div className={`${className} bg-stone-100 animate-pulse flex items-center justify-center`}>
        <div className="text-stone-300 font-serif italic text-xs">Creando visual...</div>
      </div>
    );
  }

  return (
    <img 
      src={imageUrl || fallback} 
      alt={alt} 
      className={className} 
    />
  );
};

export default GeneratedImage;
