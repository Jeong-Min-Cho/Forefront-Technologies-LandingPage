import { useState, useEffect } from 'react';

interface SplineEmbedProps {
  url: string;
  className?: string;
  fallbackGradient?: boolean;
}

export default function SplineEmbed({
  url,
  className = '',
  fallbackGradient = true,
}: SplineEmbedProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    // Set a timeout for loading
    const timeout = setTimeout(() => {
      if (!isLoaded) {
        setHasError(true);
      }
    }, 10000); // 10 second timeout

    return () => clearTimeout(timeout);
  }, [isLoaded]);

  return (
    <div className={`relative w-full h-full ${className}`}>
      {/* Loading state / Fallback gradient */}
      {(!isLoaded || hasError) && fallbackGradient && (
        <div className="absolute inset-0 bg-gradient-to-br from-primary-blue/20 via-accent-blue/10 to-transparent animate-pulse">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(74,144,217,0.2),transparent_50%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(30,77,140,0.15),transparent_40%)]" />
        </div>
      )}

      {/* Spline iframe */}
      {!hasError && (
        <iframe
          src={url}
          className={`w-full h-full border-0 transition-opacity duration-500 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          title="3D Interactive Background"
          loading="lazy"
          allow="autoplay"
        />
      )}
    </div>
  );
}
