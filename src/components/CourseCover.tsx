import { useState } from 'react';
import { CourseCategory } from '../types';

interface CourseCoverProps {
  title: string;
  category: CourseCategory;
  imageUrl?: string;
  specimenCode?: string;
  className?: string;
  priority?: boolean;
}

export function CourseCover({
  title,
  category,
  imageUrl,
  specimenCode,
  className = '',
  priority = false,
}: CourseCoverProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imageUrl && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#F4F4F5] ${className}`}>
        <img
          src={imageUrl}
          alt={title}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#0F4C3A] text-white flex flex-col justify-between p-6 select-none ${className}`}
      role="img"
      aria-label={title}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.6) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />
      <div className="relative flex items-center justify-between text-xs text-white/75 tracking-wide">
        <span>{category}</span>
        <span>{specimenCode || 'Fieldnote'}</span>
      </div>
      <div className="relative">
        <p className="font-display text-xl lg:text-2xl leading-snug text-white max-w-[18ch]">
          {title}
        </p>
      </div>
    </div>
  );
}
