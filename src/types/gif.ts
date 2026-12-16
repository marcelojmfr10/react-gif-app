export interface Gif {
  id: string;
  title: string;
  url: string;
}

// Solo los campos de la respuesta de Giphy que usa la aplicación
export interface GiphySearchResponse {
  data: {
    id: string;
    title: string;
    images: {
      downsized_medium: { url: string };
    };
  }[];
}
