import { useState } from "react";

export default function LoadingImage({ src, alt = "", className = "", ...props }) {
  // menyimpan src yang sudah selesai / gagal, jadi otomatis reset kalau src ganti
  const [loadedSrc, setLoadedSrc] = useState(null);
  const [errorSrc, setErrorSrc] = useState(null);

  const loaded = loadedSrc === src;
  const error = errorSrc === src;

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {!loaded && (
        <div
          role="status"
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-neutral-200 text-sm font-semibold text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300"
        >
          {error ? (
            <span>Foto gagal dimuat</span>
          ) : (
            <>
              <span className="h-8 w-8 animate-spin rounded-full border-4 border-current border-t-transparent" />
              <span className="animate-pulse">Memuat foto...</span>
            </>
          )}
        </div>
      )}

      <img
        {...props}
        src={src}
        alt={alt}
        // foto yang sudah ada di cache kadang selesai sebelum onLoad terpasang
        ref={(img) => {
          if (img?.complete && img.naturalWidth > 0) setLoadedSrc(src);
        }}
        onLoad={() => setLoadedSrc(src)}
        onError={() => setErrorSrc(src)}
        className={`h-full w-full object-cover transition-opacity duration-500 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}