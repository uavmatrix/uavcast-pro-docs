import React, {useEffect, useState} from 'react';
import styles from './ImageZoom.module.css';

/**
 * Click an image in the page content to view it full size. Esc, a click on the
 * backdrop or the close button closes it. Works with touch and keyboard.
 * Images inside links are left alone so the link still works.
 */
export default function ImageZoom(): React.JSX.Element | null {
  const [src, setSrc] = useState<string | null>(null);
  const [alt, setAlt] = useState('');

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = e.target as HTMLElement | null;
      if (!el || el.tagName !== 'IMG') return;
      if (el.closest('a')) return;
      if (!el.closest('.markdown, article')) return;
      e.preventDefault();
      setSrc((el as HTMLImageElement).currentSrc || (el as HTMLImageElement).src);
      setAlt((el as HTMLImageElement).alt);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSrc(null);
    };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  useEffect(() => {
    if (!src) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [src]);

  if (!src) return null;
  return (
    <div className={styles.backdrop} role="dialog" aria-modal="true" aria-label={alt || 'Image'} onClick={() => setSrc(null)}>
      <button type="button" className={styles.close} aria-label="Close" onClick={() => setSrc(null)}>
        ×
      </button>
      <img src={src} alt={alt} className={styles.image} onClick={(e) => e.stopPropagation()} />
    </div>
  );
}
