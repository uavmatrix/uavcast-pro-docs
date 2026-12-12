import React, {useEffect, useRef, useState} from 'react';
import {useLocation} from '@docusaurus/router';
import styles from './ImageZoom.module.css';

/**
 * Click or press Enter on an image in the page content to view it full size.
 * Uses a native <dialog>: Esc closes it, focus stays inside it while open, and
 * a click on the backdrop or the × closes it. Images that already open their
 * own viewer (the Screenshot component) or sit inside a button or link are
 * left alone.
 */
export default function ImageZoom(): React.JSX.Element {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [alt, setAlt] = useState('');
  const {pathname} = useLocation();

  // Make content images reachable with the keyboard after each page change.
  useEffect(() => {
    document.querySelectorAll<HTMLImageElement>('.markdown img').forEach((img) => {
      if (!img.closest('a, button, [role="button"], dialog')) img.tabIndex = 0;
    });
  }, [pathname]);

  useEffect(() => {
    const open = (img: HTMLImageElement) => {
      setSrc(img.currentSrc || img.src);
      setAlt(img.alt);
    };
    const eligible = (el: EventTarget | null): HTMLImageElement | null => {
      if (!(el instanceof HTMLImageElement)) return null;
      if (!el.closest('.markdown')) return null;
      if (el.closest('a, button, [role="button"], dialog')) return null;
      return el;
    };
    const onClick = (e: MouseEvent) => {
      const img = eligible(e.target);
      if (!img) return;
      e.preventDefault();
      open(img);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Enter') return;
      const img = eligible(e.target);
      if (!img) return;
      e.preventDefault();
      open(img);
    };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (src && !dialog.open) dialog.showModal();
    if (!src && dialog.open) dialog.close();
  }, [src]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-label={alt || 'Image'}
      onClose={() => setSrc(null)}
      onClick={(e) => {
        // A click on the backdrop lands on the dialog itself, not on the image.
        if (e.target === dialogRef.current) dialogRef.current?.close();
      }}>
      {src && (
        <>
          <button type="button" className={styles.close} aria-label="Close" onClick={() => dialogRef.current?.close()}>
            ×
          </button>
          <img src={src} alt={alt} className={styles.image} />
        </>
      )}
    </dialog>
  );
}
