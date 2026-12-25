import { createRoot } from 'react-dom/client';
import App from '../App';
import { setHost } from './host';

/**
 * The dashboard is mounted once per page and never unmounted.
 *
 * Home Assistant creates a fresh panel element each time the dashboard is
 * navigated to and throws the old one away. Mounting React into each would
 * start over every time -- subscriptions, history, scroll position. Instead
 * one container holds one React root for the life of the page, and each new
 * panel element adopts it. (Better Wall Dashboard's design, kept.)
 */
let container: HTMLDivElement | null = null;

const HOST_CSS = `
  :host {
    display: block;
    position: relative;
    width: 100%;
    height: 100vh;
    height: 100dvh;
    overflow: hidden;
    background: var(--bmd-host-page, #131313);
  }
  .bmd-host { width: 100%; height: 100%; }
`;

export function attach(element: HTMLElement): void {
  const shadow = element.shadowRoot ?? element.attachShadow({ mode: 'open' });
  if (!shadow.querySelector('style[data-host]')) {
    const style = document.createElement('style');
    style.dataset.host = '';
    style.textContent = HOST_CSS;
    shadow.append(style);
  }
  if (!container) {
    container = document.createElement('div');
    container.className = 'bmd-host';
    const styles = document.createElement('div');
    const root = document.createElement('div');
    root.style.cssText = 'width:100%;height:100%';
    container.append(styles, root);
    createRoot(root).render(<App styleTarget={styles} />);
  }
  shadow.append(container);
  restoreModalDialogs(container);
  setHost(element);
}

/**
 * Moving the container takes an open sheet with it, and a dialog moved in
 * the page leaves the top layer: still open, but drawn in place, cut off.
 * Put back without closing it, so React never hears it was shut.
 */
function restoreModalDialogs(root: HTMLElement): void {
  for (const dialog of root.querySelectorAll<HTMLDialogElement>('dialog[open]')) {
    if (dialog.matches(':modal')) continue;
    dialog.removeAttribute('open');
    dialog.showModal();
  }
}

export function detach(element: HTMLElement): void {
  if (container && element.shadowRoot?.contains(container)) setHost(null);
}
