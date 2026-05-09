import { useState, useEffect } from 'react';

export function useImagePreloader(frameCount: number, getFileUrl: (index: number) => string) {
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [loadedCount, setLoadedCount] = useState(0);

  useEffect(() => {
    // Reset state when frameCount or getFileUrl changes
    setLoaded(false);
    setLoadedCount(0);
    setImages([]);

    let imagesLoadedInEffect = 0; // Local counter for this effect run
    const imgArray: HTMLImageElement[] = [];

    if (frameCount === 0) {
      setLoaded(true);
      return;
    }

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      img.src = getFileUrl(i);
      img.onload = () => {
        imagesLoadedInEffect++;
        setLoadedCount(prev => prev + 1); // Update state for re-renders
        if (imagesLoadedInEffect === frameCount) {
          setLoaded(true);
        }
      };
      img.onerror = () => {
        imagesLoadedInEffect++;
        setLoadedCount(prev => prev + 1); // Update state even on error
        if (imagesLoadedInEffect === frameCount) {
          setLoaded(true);
        }
      };
      imgArray.push(img);
    }

    setImages(imgArray);

    return () => {
      // Cleanup function
      setImages([]);
      setLoaded(false);
      setLoadedCount(0);
    };
  }, [frameCount, getFileUrl]);

  return { images, loaded, loadedCount };
}
