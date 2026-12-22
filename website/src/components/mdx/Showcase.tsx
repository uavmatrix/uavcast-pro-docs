import React from 'react';
import clsx from 'clsx';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './Showcase.module.css';

type Props = {
  /** Image path under static/, e.g. /img/mavcraft/fly-main.webp. A picture at the same path in i18n/<path>/static/ is used for that language. */
  image: string;
  /** Alt text for the image (required: a screenshot must say what it shows). */
  alt: string;
  /** Put the image on the right instead of the left. */
  reverse?: boolean;
  children: React.ReactNode;
};

/**
 * Image and text side by side on wide screens, stacked on phones.
 * Used in MavCraft GCS pages to break up long text-and-screenshot sections.
 */
export default function Showcase({image, alt, reverse = false, children}: Props): React.JSX.Element {
  return (
    <div className={clsx(styles.row, reverse && styles.reverse)}>
      <figure className={styles.figure}>
        <img src={useBaseUrl(image)} alt={alt} loading="lazy" />
      </figure>
      <div className={styles.text}>{children}</div>
    </div>
  );
}
