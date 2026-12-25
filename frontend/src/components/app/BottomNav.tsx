import { memo } from 'react';
import styled from 'styled-components';
import { u, safeArea } from '../../theme/theme';
import { glass } from '../../theme/glass';
import Icon from '../base/Icon';
import { useConfig } from '../../layout/LayoutProvider';
import { goTo, openSheet, useUi } from '../../layout/ui';
import type { PageId } from '../../layout/types';
import { useT } from '../../lib/i18n';
import { usePageBadges } from './badges';

export const PAGE_ICONS: Record<PageId, string> = {
  home: 'mdi:home-variant',
  rooms: 'mdi:sofa',
  climate: 'mdi:thermostat',
  security: 'mdi:shield-home',
  media: 'mdi:play-circle',
  intercom: 'mdi:doorbell-video',
  energy: 'mdi:lightning-bolt',
  system: 'mdi:cog',
};

/**
 * The bottom of the screen, edge to edge: the bar, and the strip under it.
 *
 * Opaque where it matters and in the way of every touch. Content scrolled
 * under it fades out and cannot be tapped through it -- not through the gap
 * around the bar, and not in the strip at the very bottom where Android's
 * gesture bar starts "go home": a swipe that began there once pressed the
 * tile scrolled behind it.
 */
export const StyledDock = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 10;
  padding: ${u(1.8)} max(${u(1)}, ${safeArea('left')}) max(${u(1.4)}, calc(${safeArea('bottom')} + ${u(0.5)}))
    max(${u(1)}, ${safeArea('right')});
  background: linear-gradient(
    to bottom,
    rgba(var(--bmd-fade-bar), 0),
    rgba(var(--bmd-fade-bar), 0.88) ${u(1.8)},
    rgba(var(--bmd-fade-bar), 0.97)
  );
  /* Swipes that start here are the system's or nobody's: never a scroll of
     the page, never a tap on what is behind. */
  touch-action: none;
`;

/*
 * Bar and highlight are both full pills, the highlight inset by the same
 * padding on every side: so their curves are concentric and the gap
 * between them is one width all the way round.
 */
const INSET = 0.5;

const StyledNav = styled.nav`
  max-width: ${u(38)};
  margin: 0 auto;
  padding: ${u(INSET)};
  border-radius: 999px;
  ${({ theme }) => glass(theme.surface.bar, 22)}
  box-shadow:
    inset 0 1px 0 var(--bmd-highlight),
    0 ${u(0.6)} ${u(2.4)} rgba(0, 0, 0, 0.45);
`;

/*
 * Equal places, an icon each -- the page's name is its label for screen
 * readers and its tooltip. The open one is lit and a highlight slides
 * behind it: each place is the same share of the row, so where the
 * highlight goes follows from the index alone, in CSS.
 */
const GAP = 0.3;

const StyledRow = styled.div`
  --unit: calc((100% - ${u(GAP)} * (var(--n) - 1)) / var(--n));
  position: relative;
  display: flex;
  gap: ${u(GAP)};

  .highlight {
    position: absolute;
    top: 0;
    bottom: 0;
    left: calc(var(--i) * (var(--unit) + ${u(GAP)}));
    width: var(--unit);
    border-radius: 999px;
    background: color-mix(in srgb, ${({ theme }) => theme.colors.accent} 26%, transparent);
    box-shadow: inset 0 0 0 1px rgba(var(--bmd-ink), 0.07);
    transition: left 0.38s cubic-bezier(0.3, 1.2, 0.4, 1);
    pointer-events: none;
  }

  .highlight[data-hidden='true'] {
    opacity: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    .highlight {
      transition: none;
    }
  }
`;

const StyledItem = styled.button`
  position: relative;
  flex: 1 1 0;
  min-width: 0;
  height: ${u(4.2)};
  border-radius: 999px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.text.muted};
  transition: color 0.25s ease;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;

  .icon {
    font-size: ${u(1.95)};
    transition: transform 0.2s ease;
  }

  /* No wash on hover: it would sit beside the highlight and look cut off. */
  @media (hover: hover) {
    &:hover {
      color: ${({ theme }) => theme.text.primary};
    }
  }

  &:active .icon {
    transform: scale(0.88);
  }

  &[aria-current='page'] {
    color: var(--bmd-strong);
  }

  .dot {
    position: absolute;
    top: ${u(0.7)};
    left: calc(50% + ${u(0.75)});
    width: ${u(0.7)};
    height: ${u(0.7)};
    border-radius: 50%;
    background: var(--dot, ${({ theme }) => theme.colors.alert});
    box-shadow: 0 0 0 2px var(--bmd-ring);
  }
`;

/** Places in the bar, icons only: five pages and More, when there are more than six. */
export const BAR_PLACES = 6;

/**
 * The pages in the bar, and those behind More. A page opened from More
 * takes the last page's place while it is open -- so what is on screen is
 * always lit in the bar -- and gives it back when another page is chosen.
 */
export function barPages(pages: PageId[], current: PageId): { bar: PageId[]; more: PageId[] } {
  if (pages.length <= BAR_PLACES) return { bar: pages, more: [] };
  const bar = pages.slice(0, BAR_PLACES - 1);
  const more = pages.slice(BAR_PLACES - 1);
  if (more.includes(current)) bar[bar.length - 1] = current;
  return { bar, more };
}

/**
 * The pages, along the bottom where a thumb reaches them: an icon each, the open one lit with a highlight that slides to it. With more
 * than six, five and More.
 */
const BottomNav: React.FC<{ pages: PageId[] }> = ({ pages }) => {
  const t = useT();
  const { page } = useUi();
  const layout = useConfig();
  const badges = usePageBadges(layout);
  const { bar, more } = barPages(pages, page);
  const places = bar.length + (more.length ? 1 : 0);
  const index = bar.indexOf(page);
  const moreBadge = more.some(id => id !== page && badges[id]);
  return (
    <StyledNav aria-label={t('pages')}>
      <StyledRow style={{ '--n': places, '--i': Math.max(0, index) } as React.CSSProperties}>
        <span className='highlight' aria-hidden='true' data-hidden={index < 0} />
        {bar.map(id => (
          <StyledItem
            key={id}
            type='button'
            aria-label={t(`page_${id}`)}
            title={t(`page_${id}`)}
            aria-current={page === id ? 'page' : undefined}
            onClick={() => goTo(id)}
          >
            <Icon className='icon' icon={PAGE_ICONS[id]} />
            {badges[id] && <span className='dot' style={{ '--dot': badges[id] } as React.CSSProperties} />}
          </StyledItem>
        ))}
        {more.length > 0 && (
          // Always "More", whatever is open: the place where the other pages
          // are does not change its name.
          <StyledItem
            type='button'
            aria-label={t('more')}
            title={t('more')}
            aria-haspopup='dialog'
            onClick={() => openSheet({ kind: 'more' })}
          >
            <Icon className='icon' icon='mdi:dots-horizontal' />
            {moreBadge && <span className='dot' />}
          </StyledItem>
        )}
      </StyledRow>
    </StyledNav>
  );
};

export default memo(BottomNav);
