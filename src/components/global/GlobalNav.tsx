import React from 'react';
import { readPartial } from './partial';

/* Markup: /partials/header.html. Styles: /site-chrome.css. Behavior: /site.js. */
export function GlobalNav({ currentPath }: { currentPath?: string }) {
  return <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: readPartial('header', currentPath) }} />;
}
