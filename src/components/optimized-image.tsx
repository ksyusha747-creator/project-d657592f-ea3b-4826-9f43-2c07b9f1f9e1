import { type CSSProperties } from "react";

export type ImageSource = { url: string; width: number };

type Props = {
  /** JPEG fallback: used by browsers without WebP support. */
  src: string;
  /** WebP candidates, any order — the component sorts them by width. */
  webp?: ImageSource[];
  /** How wide the image is displayed, so the browser picks the smallest enough file. */
  sizes?: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  style?: CSSProperties;
  loading?: "lazy" | "eager";
  fetchPriority?: "high" | "low" | "auto";
};

/**
 * Renders a <picture> with width-matched WebP candidates and a JPEG fallback,
 * so phones download a few dozen kilobytes instead of the full-size photo.
 */
export function OptimizedImage({
  src,
  webp,
  sizes,
  alt,
  width,
  height,
  className,
  style,
  loading = "lazy",
  fetchPriority = "auto",
}: Props) {
  const sources = [...(webp ?? [])].sort((a, b) => a.width - b.width);
  const srcSet = sources.map((s) => `${s.url} ${s.width}w`).join(", ");

  return (
    <picture className="block h-full w-full">
      {sources.length > 0 && <source type="image/webp" srcSet={srcSet} sizes={sizes} />}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
        className={className}
        style={style}
      />
    </picture>
  );
}
