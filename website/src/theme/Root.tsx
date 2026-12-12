import React, {useEffect} from 'react';
import ImageZoom from '@site/src/components/ImageZoom';

/** Site-wide wrapper: adds the click-to-enlarge image viewer to every page. */
export default function Root({children}: {children: React.ReactNode}): React.JSX.Element {
  return (
    <>
      {children}
      <ImageZoom />
    </>
  );
}
