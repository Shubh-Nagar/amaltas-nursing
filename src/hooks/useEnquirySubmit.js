import { useCallback } from 'react';

/**
 * Submit handler for the enquiry / contact forms.
 * Matches the original behaviour: no backend, just a thank-you alert.
 * TODO: post the FormData to an API endpoint (or a form service) before going live.
 */
export function useEnquirySubmit(thankYouMessage) {
  return useCallback(
    (event) => {
      event.preventDefault();
      window.alert(thankYouMessage);
    },
    [thankYouMessage],
  );
}
