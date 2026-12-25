import { createGlobalStyle } from 'styled-components';

/**
 * Global for the dashboard, not the page: these rules live inside our shadow
 * root. Each reset is wrapped in :where(), which has no specificity, so a
 * component's own single-class rules always win over it.
 */
const GlobalStyle = createGlobalStyle`
  .bmd-root {
    font-family: ${({ theme }) => theme.font};
    color: ${({ theme }) => theme.text.primary};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    -webkit-tap-highlight-color: transparent;
    /* A long press opens details; it must not select text or call up the
       phone's copy menu. */
    user-select: none;
    -webkit-user-select: none;
    -webkit-touch-callout: none;
  }

  :where(.bmd-root) *,
  :where(.bmd-root) *::before,
  :where(.bmd-root) *::after {
    box-sizing: border-box;
  }

  :where(.bmd-root p, .bmd-root h1, .bmd-root h2, .bmd-root h3) {
    margin: 0;
  }

  /* The weather icons' clouds are near white, drawn for dark glass: in the
     light look a shade darker with a soft shadow round them, so they read. */
  .bmd-root[data-theme='light'] img[data-weather] {
    filter: brightness(0.78) saturate(1.4) drop-shadow(0 1px 2px rgba(30, 45, 70, 0.3));
  }

  :where(.bmd-root img) {
    user-select: none;
    -webkit-user-drag: none;
  }

  :where(.bmd-root button) {
    font: inherit;
    color: inherit;
    background: none;
    border: none;
    padding: 0;
    margin: 0;
    cursor: pointer;
    text-align: inherit;
  }

  /* A ring for the keyboard, none for a finger: a sheet focuses its first
     button as it opens, and a ring round it reads as a selection. */
  :where(.bmd-root) :focus:not(:focus-visible) {
    outline: none;
  }

  :where(.bmd-root input) {
    font: inherit;
    color: inherit;
    user-select: text;
    -webkit-user-select: text;
  }
`;

export default GlobalStyle;
