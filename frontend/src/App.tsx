import { useLayoutEffect, useRef } from 'react';
import { StyleSheetManager, ThemeProvider } from 'styled-components';
import theme from './theme/theme';
import GlobalStyle from './theme/global';
import { LayoutProvider } from './layout/LayoutProvider';
import Shell from './components/app/Shell';

/**
 * Every length is a multiple of `--u`, set here from the dashboard's own
 * width: 11 px on a 360 px phone, about 12.5 on a 430 px one, never more
 * than 14 -- a tablet gets a phone's column, centred, not a giant one.
 * Written straight to the element, so turning the phone renders nothing.
 */
function useUnit(ref: React.RefObject<HTMLDivElement | null>): void {
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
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
  }, [ref]);
}

const App: React.FC<{ styleTarget: HTMLElement }> = ({ styleTarget }) => {
  const ref = useRef<HTMLDivElement>(null);
  useUnit(ref);
  return (
    // disableCSSOMInjection: rules go in as text, so they survive the
    // container moving to the next panel element (see panel/mount).
    <StyleSheetManager target={styleTarget} disableCSSOMInjection>
      <ThemeProvider theme={theme}>
        <GlobalStyle />
        <div ref={ref} className='bmd-root' style={{ width: '100%', height: '100%', '--u': '12px' } as React.CSSProperties}>
          <LayoutProvider>
            <Shell />
          </LayoutProvider>
        </div>
      </ThemeProvider>
    </StyleSheetManager>
  );
};

export default App;
