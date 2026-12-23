import { faXmark } from '@fortawesome/free-solid-svg-icons';
import { useEffect } from 'react';
import { cn } from '../../lib/cn';
import Icon from './Icon';

/**
 * Full-screen image viewer. The image stays set after closing, so it fades out with the viewer.
 * Closes on the button, the backdrop, or Escape. The page does not scroll while it is open.
 */
export default function Lightbox({ open, image, onClose }) {
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      id="lightbox"
      className={cn(
        'fixed inset-0 z-[9999] flex items-center justify-center trans',
        open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
      )}
    >
      <div className="absolute inset-0 bg-[rgba(0,0,0,0.95)]" onClick={onClose} />
      <div
        className={cn(
          'relative z-[1] max-h-[85vh] max-w-[90vw] overflow-hidden rounded-[4px] trans-slow',
          open ? '[transform:scale(1)]' : '[transform:scale(0.9)]',
        )}
      >
        <button
          type="button"
          aria-label="إغلاق"
          onClick={onClose}
          className="absolute top-4 left-4 z-[2] flex h-11 w-11 cursor-pointer items-center justify-center rounded-[50%] border-none bg-white-20 text-[1rem] leading-[normal] text-white backdrop-blur-[10px] trans hover:bg-gold hover:text-black"
        >
          <Icon icon={faXmark} />
        </button>
        <img
          src={image?.src}
          alt={image?.alt ?? ''}
          className="max-h-[85vh] max-w-[90vw] object-contain"
        />
      </div>
    </div>
  );
}
