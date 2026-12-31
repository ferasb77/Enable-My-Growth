import React from 'react';
import { readPartial } from './partial';

/* Markup: /partials/footer.html. Styles: /site-chrome.css. */
export function GlobalFooter() {
  return <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: readPartial('footer') }} />;
}
