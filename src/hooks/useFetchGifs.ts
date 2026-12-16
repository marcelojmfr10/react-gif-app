import { useState, useEffect } from "react";
import { getGifs } from "../helpers/getGifs";
import type { Gif } from "../types/gif";

export const useFetchGifs = (category: string) => {
  const [images, setImages] = useState<Gif[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const getImages = async () => {
    const newImages = await getGifs(category);
    setImages(newImages);
    setIsLoading(false);
  };

  useEffect(() => {
    // para que solo lo ejecute cuando se construye el componente
    getImages();
  }, []);

  return {
    images,
    isLoading,
  };
};
