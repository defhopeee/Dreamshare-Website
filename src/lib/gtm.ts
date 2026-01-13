/**
 * Google Tag Manager utility functions
 */

type GTMEvent = {
  event: string;
  [key: string]: any;
};

/**
 * Push event to GTM dataLayer
 * @param event - GTM event object
 */
export function gtmPush(event: GTMEvent): void {
  if (typeof window !== 'undefined' && (window as any).dataLayer) {
    (window as any).dataLayer.push(event);
  }
}

/**
 * Track button click event
 */
export function trackButtonClick(buttonName: string, section: string): void {
  gtmPush({
    event: 'button_click',
    button_name: buttonName,
    section: section,
  });
}

/**
 * Track modal open event
 */
export function trackModalOpen(modalName: string): void {
  gtmPush({
    event: 'modal_open',
    modal_name: modalName,
  });
}

/**
 * Track load more event
 */
export function trackLoadMore(section: string, page: number): void {
  gtmPush({
    event: 'load_more',
    section: section,
    page: page,
  });
}
