
import { useState } from "react";

type MovieImageProps = {
  src: string | null;
  alt: string;
  className?: string;
  imageClassName?: string;
  loading?: "eager" | "lazy";
};

export default function MovieImage({
  src,
  alt,
  className = "",
  imageClassName = "",
  loading = "lazy",
}: MovieImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#170e18] ${className}`}>
      {(!src || !loaded || error) && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="animate-pulse text-2xl font-bold text-pink-500">
            Movia.
          </span>
        </div>
      )}

      {src && !error && (
        <img
          src={src}
          alt={alt}
          loading={loading}
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          className={`h-full w-full object-cover transition-opacity duration-500 ${
            loaded ? "opacity-100" : "opacity-0"
          } ${imageClassName}`}
        />
      )}
    </div>
  );
}
