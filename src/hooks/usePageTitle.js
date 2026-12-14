import { useEffect } from 'react';
import { HOME_TITLE, SITE_NAME } from '../config/site';

/** Sets document.title the same way the original router did: "<Page> | <Site>", or the home title. */
export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE_NAME}` : HOME_TITLE;
  }, [title]);
}
