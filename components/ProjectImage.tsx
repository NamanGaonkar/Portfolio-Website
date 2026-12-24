'use client';

import Image from 'next/image';
import { useState } from 'react';

interface ProjectImageProps {
  src: string;
  alt: string;
  /** Responsive size hint — keep accurate or the browser over-fetches on shelves */
  sizes?: string;
  className?: string;
}

export default function ProjectImage({
  src,
  alt,
  sizes = '(max-width: 768px) 100vw, 50vw',
  className = '',
}: ProjectImageProps) {
  const [imageError, setImageError] = useState(false);

  if (imageError) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-surface-subtle">
        <span className="font-mono text-xs text-fg-subtle">No preview</span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      className={`object-cover ${className}`}
      sizes={sizes}
      quality={75}
      loading="lazy"
      onError={() => setImageError(true)}
    />
  );
}
