import { useLayoutEffect, useMemo, useRef } from 'react';
import { StyleSheetManager, ThemeProvider } from 'styled-components';
import theme, { themeVariables } from './theme/theme';
import { useDarkMode } from './theme/useDarkMode';
import GlobalStyle from './theme/global';
import { LayoutProvider } from './layout/LayoutProvider';
import Shell from './components/app/Shell';
import EditorPage from './components/editor/EditorPage';
import { usePanelMode } from './panel/mode';

/**
 * Every length is a multiple of `--u`, set here from the dashboard's own
 * width: 11 px on a 360 px phone, about 12.5 on a 430 px one, never more
 * than 14 -- a tablet gets a phone's column, centred, not a giant one.
 * Written straight to the element, so turning the phone renders nothing.
 */
function useUnit(ref: React.RefObject<HTMLDivElement | null>, enabled: boolean): void {
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (!enabled) {
      // The editor sets its own, on the phone it draws.
      element.style.setProperty('--u', '12px');
      return;
    }
    const apply = () => {
      const width = element.offsetWidth;
      if (!width) return;
      const unit = Math.max(11, Math.min(14, width / 34.5));
      element.style.setProperty('--u', `${unit.toFixed(2)}px`);
    };
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, enabled]);
}

const App: React.FC<{ styleTarget: HTMLElement }> = ({ styleTarget }) => {
  const ref = useRef<HTMLDivElement>(null);
  const mode = usePanelMode();
  useUnit(ref, mode === 'dashboard');
  const dark = useDarkMode();
  const variables = useMemo(() => themeVariables(dark), [dark]);
  // The panel behind the dashboard too, so no dark edge shows in light.
  useLayoutEffect(() => {
    const root = ref.current?.getRootNode();
    if (root instanceof ShadowRoot) (root.host as HTMLElement).style.setProperty('--bmd-host-page', variables['--bmd-page']);
  }, [variables]);
  return (
    // disableCSSOMInjection: rules go in as text, so they survive the
    // container moving to the next panel element (see panel/mount).
    <StyleSheetManager target={styleTarget} disableCSSOMInjection>
      <ThemeProvider theme={theme}>
        <GlobalStyle />
        <div
          ref={ref}
          className='bmd-root'
          data-theme={dark ? 'dark' : 'light'}
          style={{ width: '100%', height: '100%', '--u': '12px', ...variables } as React.CSSProperties}
        >
          <LayoutProvider>{mode === 'editor' ? <EditorPage /> : <Shell />}</LayoutProvider>
        </div>
      </ThemeProvider>
    </StyleSheetManager>
  );
};

export default App;
