'use client';

import { useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, ChevronLeft, ChevronRight } from 'lucide-react';
import { createPortal } from 'react-dom';

interface ImageLightboxProps {
  src: string;
  images?: string[];
  currentIndex?: number;
  onIndexChange?: (index: number) => void;
  alt: string;
  isOpen: boolean;
  onClose: () => void;
}

export default function ImageLightbox({
  src,
  images,
  currentIndex = 0,
  onIndexChange,
  alt,
  isOpen,
  onClose,
}: ImageLightboxProps) {
  const imageList = images && images.length > 0 ? images : [src];
  const hasMultiple = imageList.length > 1;
  const activeSrc = imageList[currentIndex] ?? src;

  const handlePrev = useCallback(() => {
    if (!hasMultiple || !onIndexChange) return;
    onIndexChange((currentIndex - 1 + imageList.length) % imageList.length);
  }, [currentIndex, hasMultiple, imageList.length, onIndexChange]);

  const handleNext = useCallback(() => {
    if (!hasMultiple || !onIndexChange) return;
    onIndexChange((currentIndex + 1) % imageList.length);
  }, [currentIndex, hasMultiple, imageList.length, onIndexChange]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    },
    [onClose, handlePrev, handleNext]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, handleKeyDown]);

  if (typeof window === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-8"
          style={{ background: 'rgba(0, 0, 0, 0.85)', backdropFilter: 'blur(12px)' }}
          onClick={onClose}
        >
          {/* Close button */}
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ delay: 0.1 }}
            onClick={onClose}
            className="absolute top-4 right-4 md:top-6 md:right-6 w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-200 cursor-pointer z-10"
            style={{
              background: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              color: '#fff',
            }}
            aria-label="Close lightbox"
          >
            <X size={20} />
          </motion.button>

          {/* Previous button */}
          {hasMultiple && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-200 cursor-pointer z-10"
              style={{
                background: 'rgba(255, 255, 255, 0.12)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: '#fff',
              }}
              aria-label="Previous screenshot"
            >
              <ChevronLeft size={22} />
            </button>
          )}

          {/* Next button */}
          {hasMultiple && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center transition-colors duration-200 cursor-pointer z-10"
              style={{
                background: 'rgba(255, 255, 255, 0.12)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: '#fff',
              }}
              aria-label="Next screenshot"
            >
              <ChevronRight size={22} />
            </button>
          )}

          {/* Caption */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ delay: 0.15 }}
            className="absolute bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 text-sm font-medium px-4 py-2 rounded-lg"
            style={{
              background: 'rgba(0, 0, 0, 0.6)',
              color: 'rgba(255, 255, 255, 0.8)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            {alt}
            {hasMultiple ? ` (${currentIndex + 1} / ${imageList.length})` : ''}
          </motion.p>

          {/* Image */}
          <motion.img
            key={activeSrc}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            src={activeSrc}
            alt={alt}
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[85vh] rounded-xl object-contain"
            style={{
              boxShadow: '0 25px 80px rgba(0, 0, 0, 0.6)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

/** Small zoom icon overlay for clickable images */
export function ZoomOverlay() {
  return (
    <div
      className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer"
      style={{ background: 'rgba(0, 0, 0, 0.4)', zIndex: 2 }}
    >
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center"
        style={{
          background: 'rgba(255, 255, 255, 0.15)',
          backdropFilter: 'blur(4px)',
          border: '1px solid rgba(255, 255, 255, 0.25)',
          color: '#fff',
        }}
      >
        <ZoomIn size={18} />
      </div>
    </div>
  );
}
