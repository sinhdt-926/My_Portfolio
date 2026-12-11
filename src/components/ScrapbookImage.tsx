import { useState } from 'react';
import { ImagePlus } from 'lucide-react';

interface ScrapbookImageProps {
  src: string;
  alt: string;
  fileName: string;
  hint: string;
}

export function ScrapbookImage({ src, alt, fileName, hint }: ScrapbookImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="x-img-placeholder" role="img" aria-label={alt}>
        <div className="x-img-placeholder-icon">
          <ImagePlus size={22} />
        </div>
        <p className="x-img-placeholder-title">Chờ thêm hình ảnh</p>
        <code className="x-img-placeholder-file">public/images/{fileName}</code>
        <p className="x-img-placeholder-hint">{hint}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setHasError(true)}
    />
  );
}
