import {useState} from 'react';
import {Layers} from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  priority?: boolean;
}

export function SafeImage({
  src,
  alt,
  aspectClass = 'aspect-video',
  className = '',
  priority = false,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-zinc-900 ${aspectClass} ${className}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-zinc-900 via-zinc-950 to-red-950/30 p-6 text-center">
          <Layers className="h-7 w-7 text-red-500/80" aria-hidden="true" />
          <p className="max-w-xs text-xs text-zinc-400">{alt}</p>
        </div>
      )}
    </div>
  );
}
