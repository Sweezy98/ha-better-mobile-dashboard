import { useEffect, useRef, useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { u } from '../../theme/theme';
import { glass } from '../../theme/glass';
import { pushBack } from '../../lib/back';
import { useInPreview } from '../../layout/LayoutProvider';

const rise = keyframes`
  from { transform: translateY(100%); }
  to { transform: none; }
`;

const fade = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

const StyledDialog = styled.dialog`
  /* In the top layer: nothing of the page can cover it or cut it off. */
  position: fixed;
  inset: auto 0 0 0;
  margin: 0 auto;
  width: 100%;
  max-width: ${u(40)};
  max-height: calc(100dvh - max(${u(3)}, env(safe-area-inset-top)));
  padding: 0;
  border-radius: ${u(2)} ${u(2)} 0 0;
  ${({ theme }) => glass(theme.surface.sheet, 30)}
  border-bottom: none;
  color: ${({ theme }) => theme.text.primary};
  font-family: ${({ theme }) => theme.font};
  overflow: hidden;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;

  &[open] {
    display: flex;
    flex-direction: column;
    animation: ${rise} 0.32s cubic-bezier(0.2, 0.8, 0.2, 1);
  }

  &::backdrop {
    background: ${({ theme }) => theme.backdrop};
    animation: ${fade} 0.3s ease-out;
  }

  &:focus {
    outline: none;
  }

  /* Wide enough to float: a card in the middle, not a drawer -- but never
     in the editor's phone, which is a phone whatever the editor's width. */
  @media (min-width: 700px) {
    &:not([data-preview]) {
      inset: 0;
      margin: auto;
      border-radius: ${u(2)};
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      max-height: min(${u(64)}, calc(100dvh - ${u(6)}));
    }
  }

  /* In the editor's phone: not in the top layer (showModal puts it over
     the whole editor), but held by the phone -- whose transform makes it
     the box a fixed element is placed in. */
  &[data-preview] {
    z-index: 20;
    max-height: calc(100% - ${u(4)});
  }
`;

/** The dim behind a sheet in the editor's phone, where there is no ::backdrop. */
const StyledPreviewBackdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 19;
  background: ${({ theme }) => theme.backdrop};
  animation: ${fade} 0.3s ease-out;
`;

const StyledGrip = styled.div`
  flex: none;
  padding: ${u(0.8)} 0 ${u(0.2)};
  touch-action: none;
  cursor: grab;

  &::before {
    content: '';
    display: block;
    width: ${u(3.2)};
    height: ${u(0.4)};
    margin: 0 auto;
    border-radius: ${u(0.2)};
    background: rgba(255, 255, 255, 0.25);
  }
`;

const StyledHead = styled.header`
  flex: none;
  display: flex;
  align-items: center;
  gap: ${u(1)};
  padding: ${u(0.6)} ${u(1.6)} ${u(1)};
  touch-action: none;

  h2 {
    flex: 1;
    min-width: 0;
    font-size: ${u(1.45)};
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
`;

const StyledBody = styled.div`
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 0 ${u(1.6)} max(${u(1.6)}, calc(env(safe-area-inset-bottom) + ${u(0.8)}));
  display: flex;
  flex-direction: column;
  gap: ${u(1.2)};

  /* The body scrolls; what is in it keeps its height. A card that clips
     its corners (overflow: hidden) could otherwise be squeezed to fit, cut
     off with nothing to scroll -- what happened on a desktop's shorter
     window. */
  > * {
    flex-shrink: 0;
  }
`;

interface SheetProps {
  open: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  /** Beside the title: an icon, a button. */
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
  children: React.ReactNode;
  /** The colour of what it shows when that is on, for the sheen. */
  onColor?: string;
}

/**
 * A sheet that rises from the bottom, as a phone's own do.
 *
 * Closed by dragging it down, by tapping beside it, and by the phone's back
 * gesture or button -- which on Android is how everybody closes anything,
 * and which would otherwise leave the dashboard. Only rendered while open,
 * so a closed sheet costs nothing.
 */
const Sheet: React.FC<SheetProps> = props => (props.open ? <OpenSheet {...props} /> : null);

const OpenSheet: React.FC<SheetProps> = ({ onClose, title, leading, trailing, children, onColor }) => {
  const ref = useRef<HTMLDialogElement>(null);
  const preview = useInPreview();
  const previewRef = useRef(preview);
  const [drag, setDrag] = useState(0);
  const dragStart = useRef<number | null>(null);
  const close = useRef(onClose);
  useEffect(() => {
    close.current = onClose;
  });

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (!dialog.open) {
      if (previewRef.current) dialog.show();
      else dialog.showModal();
    }
    // Focus on the sheet itself, not on its first button, which showModal()
    // picks: a ring round "Media" as the More list opens reads as a choice
    // already made. (React's autoFocus calls focus() before showModal(), which
    // then moves it again.)
    dialog.focus({ preventScroll: true });
    // Back closes the sheet; closing it any other way takes that step back.
    const release = pushBack(() => close.current());
    return () => {
      release();
      if (dialog.open) dialog.close();
    };
  }, []);

  const onPointerDown = (event: React.PointerEvent) => {
    dragStart.current = event.clientY;
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event: React.PointerEvent) => {
    if (dragStart.current === null) return;
    setDrag(Math.max(0, event.clientY - dragStart.current));
  };
  const onPointerUp = () => {
    if (dragStart.current === null) return;
    dragStart.current = null;
    if (drag > 90) close.current();
    setDrag(0);
  };
  const dragHandlers = { onPointerDown, onPointerMove, onPointerUp, onPointerCancel: onPointerUp };

  return (
    <>
      {preview && <StyledPreviewBackdrop onClick={() => close.current()} />}
      <StyledDialog
        ref={ref}
        tabIndex={-1}
        data-preview={preview ? '' : undefined}
        data-on={onColor ? 'true' : undefined}
        style={{
          transform: drag ? `translateY(${drag}px)` : undefined,
          transition: drag ? 'none' : 'transform 0.2s ease',
          ...(onColor
            ? ({
                '--own-sheen': `radial-gradient(circle at 0 0, color-mix(in srgb, ${onColor} 22%, transparent), transparent 360px)`,
              } as React.CSSProperties)
            : {}),
        }}
        onCancel={event => {
          event.preventDefault();
          close.current();
        }}
        onClick={event => {
          // A tap on the backdrop lands on the dialog itself.
          if (event.target === event.currentTarget) {
            const box = event.currentTarget.getBoundingClientRect();
            const inside =
              event.clientY >= box.top && event.clientY <= box.bottom && event.clientX >= box.left && event.clientX <= box.right;
            if (!inside) close.current();
          }
        }}
      >
        <StyledGrip {...dragHandlers} />
        {(title || leading || trailing) && (
          <StyledHead {...dragHandlers}>
            {leading}
            <h2>{title}</h2>
            {trailing && <span onPointerDown={event => event.stopPropagation()}>{trailing}</span>}
          </StyledHead>
        )}
        <StyledBody>{children}</StyledBody>
      </StyledDialog>
    </>
  );
};

export default Sheet;
