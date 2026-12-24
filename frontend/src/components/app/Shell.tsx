import { useLayoutEffect, useMemo, useRef } from 'react';
import styled from 'styled-components';
import { u } from '../../theme/theme';
import backgroundUrl from '../../assets/background.jpg';
import BottomNav, { StyledDock } from './BottomNav';
import EditBar from './EditBar';
import SheetHost from '../sheets/SheetHost';
import ConnectionBanner from './ConnectionBanner';
import { useLayoutContext } from '../../layout/LayoutProvider';
import { useImageUrl } from '../../hooks/useImageUrl';
import { goTo, useUi } from '../../layout/ui';
import type { PageId } from '../../layout/types';
import { useT } from '../../lib/i18n';
import HomePage from '../../pages/HomePage';
import RoomsPage from '../../pages/RoomsPage';
import ClimatePage from '../../pages/ClimatePage';
import SecurityPage from '../../pages/SecurityPage';
import MediaPage from '../../pages/MediaPage';
import IntercomPage from '../../pages/IntercomPage';
import SystemPage from '../../pages/SystemPage';
import EnergyPage from '../../pages/EnergyPage';

const StyledShell = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  isolation: isolate;
  background: #131313;

  /* The user's picture -- Better Wall Dashboard's mountains by default --
     darkened and blurred as they set it. Blurred a little larger than the
     screen, so the blur has no pale edge. */
  .bg {
    position: absolute;
    inset: calc(var(--blur, 0px) * -2);
    z-index: -1;
    background: #131313 center / cover no-repeat;
    filter: blur(var(--blur, 0px));
  }

  .bg::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(rgba(10, 10, 10, var(--dim)), rgba(10, 10, 10, min(0.97, calc(var(--dim) + 0.08))));
  }
`;

/** The picture behind the page, as this user set it. */
const Background: React.FC = () => {
  const { personal } = useLayoutContext();
  const { image, dim, blur } = personal.background;
  const url = useImageUrl(image, backgroundUrl);
  return (
    <div
      className='bg'
      aria-hidden='true'
      style={
        {
          backgroundImage: url ? `url("${url}")` : undefined,
          '--dim': dim,
          '--blur': `${blur}px`,
        } as React.CSSProperties
      }
    />
  );
};

const StyledScroll = styled.main`
  --page-pad: max(${u(1.4)}, env(safe-area-inset-left));
  position: absolute;
  inset: 0;
  overflow-y: auto;
  overflow-x: hidden;
  overscroll-behavior-y: contain;
  -webkit-overflow-scrolling: touch;
  padding: max(${u(1)}, env(safe-area-inset-top)) var(--page-pad) calc(${u(10.5)} + env(safe-area-inset-bottom));
  scrollbar-width: none;

  &::-webkit-scrollbar {
    display: none;
  }
`;

const StyledMessage = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: ${u(3)};
  text-align: center;
  font-size: ${u(1.15)};
  line-height: 1.5;
  color: ${({ theme }) => theme.text.secondary};
`;

const PAGES: Record<PageId, React.FC> = {
  home: HomePage,
  rooms: RoomsPage,
  climate: ClimatePage,
  security: SecurityPage,
  media: MediaPage,
  intercom: IntercomPage,
  energy: EnergyPage,
  system: SystemPage,
};

/**
 * The whole dashboard: the page, scrolling under a bar that stays at the
 * bottom. One page is drawn at a time -- a phone has the memory of a phone
 * -- and each remembers where it was scrolled to while it is away.
 */
const Shell: React.FC = () => {
  const t = useT();
  const { view, error, config: layout } = useLayoutContext();
  const { page, room, editing } = useUi();
  const scroll = useRef<HTMLElement>(null);
  const positions = useRef(new Map<string, number>());
  const pages = useMemo(() => layout.pages.filter(id => !layout.hidden_pages.includes(id)), [layout.pages, layout.hidden_pages]);
  const current = pages.includes(page) ? page : (pages[0] ?? 'home');
  const key = `${current}:${room ?? ''}`;

  useLayoutEffect(() => {
    const element = scroll.current;
    if (!element) return;
    element.scrollTop = positions.current.get(key) ?? 0;
    const remember = () => positions.current.set(key, element.scrollTop);
    element.addEventListener('scroll', remember, { passive: true });
    return () => element.removeEventListener('scroll', remember);
  }, [key]);

  if (error) {
    return (
      <StyledShell>
        <Background />
        <StyledMessage>{error === 'not_loaded' ? t('not_loaded') : error}</StyledMessage>
      </StyledShell>
    );
  }
  if (!view) {
    return (
      <StyledShell>
        <Background />
        <StyledMessage>{t('loading')}</StyledMessage>
      </StyledShell>
    );
  }
  const Page = PAGES[current];
  return (
    <StyledShell>
      <Background />
      <StyledScroll ref={scroll}>
        <Page key={current} />
      </StyledScroll>
      <ConnectionBanner />
      <StyledDock>{editing ? <EditBar /> : <BottomNav pages={pages} />}</StyledDock>
      <SheetHost pages={pages} onPage={goTo} />
    </StyledShell>
  );
};

export default Shell;
