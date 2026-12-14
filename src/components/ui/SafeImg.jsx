import { useState } from 'react';

/**
 * <img> that hides itself if the file fails to load (the original used inline onerror).
 * With `hideParent`, the wrapping element is hidden instead (used by the press-clipping cards).
 */
export default function SafeImg({ hideParent = false, alt = '', ...props }) {
  const [failed, setFailed] = useState(false);

  const handleError = (event) => {
    if (hideParent && event.currentTarget.parentElement) {
      event.currentTarget.parentElement.style.display = 'none';
    }
    setFailed(true);
  };

  if (failed && !hideParent) return null;
  return <img alt={alt} onError={handleError} {...props} />;
}
