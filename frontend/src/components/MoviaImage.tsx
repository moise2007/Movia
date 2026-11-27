
import { useEffect, useState } from "react";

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
  const [isLoading, setIsLoading] = useState(Boolean(src));
  const [hasError, setHasError] = useState(!src);

  useEffect(() => {
    setIsLoading(Boolean(src));
    setHasError(!src);
  }, [src]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Animation Movia */}
      {(isLoading || hasError) && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#170e18]">
          <div className="relative flex flex-col items-center">
            {/* Cercle animé */}
            <div className="absolute h-20 w-20 animate-ping rounded-full bg-pink-500/10" />

            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-pink-500/20 bg-pink-500/10">
              <span className="text-xl font-black tracking-tight text-pink-500">
                m<span className="animate-pulse">.</span>
              </span>
            </div>

            <span className="mt-3 text-xs font-bold tracking-[0.2em] text-pink-400">
              MOVIA
            </span>

            {isLoading && (
              <div className="mt-3 h-1 w-12 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-full origin-left animate-[loading_1.5s_ease-in-out_infinite] rounded-full bg-pink-500" />
              </div>
            )}
          </div>
        </div>
      )}

      {/* Image */}
      {src && !hasError && (
        <img
          src={src}
          alt={alt}
          loading={loading}
          onLoad={() => setIsLoading(false)}
          onError={() => {
            setIsLoading(false);
            setHasError(true);
          }}
          className={`relative z-10 h-full w-full transition-opacity duration-500 ${
            isLoading ? "opacity-0" : "opacity-100"
          } ${imageClassName}`}
        />
      )}
    </div>
  );
}
