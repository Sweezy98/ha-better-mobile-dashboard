import { memo } from 'react';
import styled from 'styled-components';
import { u } from '../../theme/theme';
import { glass } from '../../theme/glass';
import Icon from '../base/Icon';
import { useLayout } from '../../layout/LayoutProvider';
import { goTo, openSheet, useUi } from '../../layout/ui';
import { MAX_NAV_PAGES, type PageId } from '../../layout/types';
import { splitNav } from '../../layout/order';
import { useT } from '../../lib/i18n';
import { usePageBadges } from './badges';

export const PAGE_ICONS: Record<PageId, string> = {
  home: 'mdi:home-variant',
  rooms: 'mdi:sofa',
  climate: 'mdi:thermostat',
  security: 'mdi:shield-home',
  media: 'mdi:play-circle',
  intercom: 'mdi:doorbell-video',
  system: 'mdi:cog',
};

const StyledNav = styled.nav`
  position: absolute;
  left: max(${u(1)}, env(safe-area-inset-left));
  right: max(${u(1)}, env(safe-area-inset-right));
  bottom: max(${u(1)}, env(safe-area-inset-bottom));
  z-index: 10;
  max-width: ${u(40)};
  margin: 0 auto;
  display: flex;
  justify-content: space-around;
  gap: ${u(0.3)};
  padding: ${u(0.55)};
  border-radius: ${u(2.6)};
  ${({ theme }) => glass(theme.surface.bar, 22)}
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.1),
    0 ${u(0.6)} ${u(2.4)} rgba(0, 0, 0, 0.45);
`;

const StyledItem = styled.button`
  position: relative;
  flex: 1 1 0;
  min-width: 0;
  height: ${u(4.4)};
  border-radius: ${u(2.2)};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${u(0.2)};
  color: ${({ theme }) => theme.text.muted};
  transition:
    background-color 0.25s ease,
    color 0.25s ease;
  touch-action: manipulation;

  .icon {
    font-size: ${u(1.7)};
  }

  .label {
    font-size: ${u(0.78)};
    font-weight: 600;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  &[aria-current='page'] {
    color: #fff;
    background-color: color-mix(in srgb, ${({ theme }) => theme.colors.accent} 26%, transparent);
  }

  .dot {
    position: absolute;
    top: ${u(0.6)};
    left: calc(50% + ${u(0.8)});
    width: ${u(0.7)};
    height: ${u(0.7)};
    border-radius: 50%;
    background: var(--dot, ${({ theme }) => theme.colors.alert});
    box-shadow: 0 0 0 2px rgba(22, 22, 26, 0.9);
  }
`;

/**
 * The pages, along the bottom where a thumb reaches them. Five fit; with
 * more, the fifth place is "More", which lists the rest.
 */
const BottomNav: React.FC<{ pages: PageId[] }> = ({ pages }) => {
  const t = useT();
  const { page } = useUi();
  const layout = useLayout();
  const badges = usePageBadges(layout);
  const { bar, more } = splitNav(pages, MAX_NAV_PAGES);
  const moreActive = more.includes(page);
  const moreBadge = more.some(id => badges[id]);
  return (
    <StyledNav aria-label={t('pages')}>
      {bar.map(id => (
        <StyledItem key={id} type='button' aria-current={page === id ? 'page' : undefined} onClick={() => goTo(id)}>
          <Icon className='icon' icon={PAGE_ICONS[id]} />
          <span className='label'>{t(`page_${id}`)}</span>
          {badges[id] && <span className='dot' style={{ '--dot': badges[id] } as React.CSSProperties} />}
        </StyledItem>
      ))}
      {more.length > 0 && (
        <StyledItem type='button' aria-current={moreActive ? 'page' : undefined} onClick={() => openSheet({ kind: 'more' })}>
          <Icon className='icon' icon={moreActive ? PAGE_ICONS[page] : 'mdi:dots-horizontal'} />
          <span className='label'>{moreActive ? t(`page_${page}`) : t('more')}</span>
          {moreBadge && <span className='dot' />}
        </StyledItem>
      )}
    </StyledNav>
  );
};

export default memo(BottomNav);
