import React, { useState, useEffect } from 'react';

const DEFAULT_FALLBACK =
  'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80';

function toSafeUrl(src) {
  if (!src) return '';
  if (src.startsWith('http://') || src.startsWith('https://') || src.startsWith('data:')) return src;
  return encodeURI(src);
}

export function SmartImage({
  localSrc,
  fallbackSrc = DEFAULT_FALLBACK,
  alt,
  style,
  className = '',
}) {
  const [src, setSrc] = useState(toSafeUrl(localSrc) || toSafeUrl(fallbackSrc) || DEFAULT_FALLBACK);

  useEffect(() => {
    setSrc(toSafeUrl(localSrc) || toSafeUrl(fallbackSrc) || DEFAULT_FALLBACK);
  }, [localSrc, fallbackSrc]);

  const handleError = () => {
    const safeFallback = toSafeUrl(fallbackSrc);
    if (src !== safeFallback && safeFallback) {
      setSrc(safeFallback);
    } else if (src !== DEFAULT_FALLBACK) {
      setSrc(DEFAULT_FALLBACK);
    }
  };

  return <img src={src} alt={alt} onError={handleError} style={style} className={className} />;
}
