import type { Gif } from "../types/gif";

type GifItemProps = Pick<Gif, "title" | "url">;

export const GifItem = ({ title, url }: GifItemProps) => {
  return (
    <div className="card">
      <img src={url} alt={title} />
      <p>{title}</p>
    </div>
  );
};
