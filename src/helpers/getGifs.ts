import type { Gif, GiphySearchResponse } from "../types/gif";

export const getGifs = async (category: string): Promise<Gif[]> => {
  const url = `https://api.giphy.com/v1/gifs/search?api_key=ESKc3L6OmIAsnoiVSwa0Yu7RXKBIfnBX&q=${category}&limit=10`;
  const resp = await fetch(url);
  const { data }: GiphySearchResponse = await resp.json();

  const gifs = data.map((img) => ({
    id: img.id,
    title: img.title,
    url: img.images.downsized_medium.url,
  }));

  // console.log(gifs);
  return gifs;
};
