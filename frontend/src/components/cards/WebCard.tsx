import { useRef } from 'react';
import styled from 'styled-components';
import { u } from '../../theme/theme';
import { card } from '../../theme/glass';
import Icon from '../base/Icon';
import { useT } from '../../lib/i18n';
import type { WebPage } from '../../layout/types';

const StyledWeb = styled.div`
  ${card}
  position: relative;
  overflow: hidden;
  padding: 0;

  .frame {
    position: relative;
    width: 100%;
  }

  iframe {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    border: 0;
    display: block;
    background: transparent;
  }

  .full {
    position: absolute;
    top: ${u(0.6)};
    right: ${u(0.6)};
    width: ${u(3)};
    height: ${u(3)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(1.4)};
    color: #fff;
    background: rgba(0, 0, 0, 0.35);
    backdrop-filter: blur(6px);
  }
`;

/** What the page may do in its frame: what Home Assistant's own webpage card allows. */
const SANDBOX = 'allow-forms allow-popups allow-pointer-lock allow-same-origin allow-scripts allow-modals allow-downloads';

/**
 * A web page in a frame -- a webcam, a weather radar -- as Home Assistant's
 * webpage card shows it: its height a share of its width. The page's own
 * styling is its own; a page that needs fitting is made for it (in
 * `/config/www`, as `/local/...`).
 */
const WebCard: React.FC<{ page: WebPage }> = ({ page }) => {
  const t = useT();
  const frame = useRef<HTMLIFrameElement>(null);
  const full = () => void frame.current?.requestFullscreen?.().catch(() => undefined);
  return (
    <StyledWeb>
      <div className='frame' style={{ paddingTop: `${page.ratio}%` }}>
        <iframe
          ref={frame}
          src={page.url}
          title={page.name || page.url}
          loading='lazy'
          sandbox={SANDBOX}
          allow='fullscreen; autoplay'
          allowFullScreen
          referrerPolicy='no-referrer-when-downgrade'
        />
      </div>
      {document.fullscreenEnabled && (
        <button type='button' className='full' aria-label={t('fullscreen')} title={t('fullscreen')} onClick={full}>
          <Icon icon='mdi:fullscreen' />
        </button>
      )}
    </StyledWeb>
  );
};

export default WebCard;
