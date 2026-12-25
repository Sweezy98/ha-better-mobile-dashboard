import styled, { css } from 'styled-components';
import { u } from '../../theme/theme';
import { card, glass, pressable } from '../../theme/glass';

/** A block of the page: a heading and what is under it. */
export const StyledSection = styled.section`
  display: flex;
  flex-direction: column;
  gap: ${u(0.9)};
  min-width: 0;
`;

export const StyledSectionHead = styled.header`
  display: flex;
  align-items: center;
  gap: ${u(0.8)};
  min-height: ${u(2.6)};
  padding: 0 ${u(0.2)};

  h2 {
    flex: 1;
    min-width: 0;
    font-size: ${u(1.25)};
    font-weight: 600;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .count {
    font-size: ${u(1)};
    color: ${({ theme }) => theme.text.muted};
    font-weight: 500;
  }
`;

export const StyledCard = styled.div`
  ${card}
  padding: ${u(1.3)};
  min-width: 0;
`;

/** Text that says there is nothing here, and what would make something appear. */
export const StyledEmpty = styled.p`
  ${card}
  padding: ${u(1.4)};
  font-size: ${u(1.05)};
  line-height: 1.45;
  color: ${({ theme }) => theme.text.secondary};
`;

/**
 * The one grid every card sits in: two to a row on a phone, more on anything
 * wider -- and always the same columns, so a card in one section is as wide
 * as a card in the next, however many each has.
 */
export const tileGrid = css`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(${u(14.5)}, 1fr));
  gap: ${u(0.9)};
`;

/** Tiles two to a row on a phone, more on anything wider. */
export const StyledTileGrid = styled.div`
  ${tileGrid}
`;

/** A row that scrolls sideways, edge to edge, its items snapping into place. */
export const StyledScroller = styled.div`
  display: flex;
  gap: ${u(0.9)};
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-padding: 0 var(--page-pad);
  margin: 0 calc(-1 * var(--page-pad));
  padding: ${u(0.2)} var(--page-pad) ${u(0.6)};
  scrollbar-width: none;
  overscroll-behavior-x: contain;

  &::-webkit-scrollbar {
    display: none;
  }

  > * {
    scroll-snap-align: start;
    flex: none;
  }
`;

export const StyledIconButton = styled.button<{ $size?: number; $tint?: string }>`
  ${({ theme }) => glass(theme.surface.base)}
  ${pressable}
  position: relative;
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: ${({ $size = 3.4 }) => u($size)};
  height: ${({ $size = 3.4 }) => u($size)};
  border-radius: 50%;
  font-size: ${({ $size = 3.4 }) => u($size * 0.46)};
  color: ${({ theme, $tint }) => $tint ?? theme.text.primary};
  box-shadow: none;

  &:disabled {
    opacity: 0.4;
  }
`;

/** A rounded button with a label: "All off", "Install", "Open". */
export const StyledPill = styled.button<{ $tint?: string; $solid?: boolean }>`
  ${({ theme }) => glass(theme.surface.raised)}
  ${pressable}
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${u(0.5)};
  min-height: ${u(3.2)};
  padding: 0 ${u(1.3)};
  border-radius: ${u(1.6)};
  font-size: ${u(1.05)};
  font-weight: 600;
  white-space: nowrap;
  box-shadow: none;
  color: ${({ theme, $tint, $solid }) => ($solid ? '#111' : ($tint ?? theme.text.primary))};
  ${({ $tint, $solid }) =>
    $solid && $tint
      ? `background-color: ${$tint}; background-image: none; border-color: transparent;`
      : $tint
        ? `background-color: color-mix(in srgb, ${$tint} 16%, transparent);`
        : ''}

  &:disabled {
    opacity: 0.45;
  }

  .icon {
    font-size: ${u(1.3)};
  }
`;

/** A row in a list inside a card: icon, text, and something at the end. */
export const StyledRow = styled.div`
  display: flex;
  align-items: center;
  gap: ${u(1)};
  min-height: ${u(4)};
  min-width: 0;

  & + & {
    border-top: 1px solid rgba(var(--bmd-ink), 0.06);
  }

  > .icon {
    flex: none;
    width: ${u(2.8)};
    height: ${u(2.8)};
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: ${u(1.35)};
    background: ${({ theme }) => theme.surface.icon};
    color: ${({ theme }) => theme.text.secondary};
  }

  > .text {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: ${u(0.15)};
  }

  .name {
    font-size: ${u(1.1)};
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .sub {
    font-size: ${u(0.95)};
    color: ${({ theme }) => theme.text.secondary};
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  > .end {
    flex: none;
    display: flex;
    align-items: center;
    gap: ${u(0.5)};
    font-size: ${u(1.05)};
    color: ${({ theme }) => theme.text.secondary};
  }
`;

export const StyledRowButton = styled(StyledRow).attrs({ as: 'button', type: 'button' })`
  width: 100%;
  text-align: left;
  ${pressable}
  border-radius: ${u(0.8)};

  &:active:not(:disabled) {
    transform: none;
    background-color: ${({ theme }) => theme.surface.pressed};
  }
`;

/** On/off, for a setting. */
export const Switch: React.FC<{ checked: boolean; onChange: (value: boolean) => void; label?: string }> = ({
  checked,
  onChange,
  label,
}) => (
  <StyledSwitch
    type='button'
    role='switch'
    aria-checked={checked}
    aria-label={label}
    data-on={checked}
    onClick={() => onChange(!checked)}
  />
);

const StyledSwitch = styled.button`
  position: relative;
  flex: none;
  width: ${u(4.2)};
  height: ${u(2.5)};
  border-radius: ${u(1.25)};
  background: rgba(var(--bmd-ink), 0.14);
  transition: background 0.2s ease;

  &::after {
    content: '';
    position: absolute;
    top: ${u(0.25)};
    left: ${u(0.25)};
    width: ${u(2)};
    height: ${u(2)};
    border-radius: 50%;
    background: #fff;
    transition: transform 0.2s ease;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
  }

  &[data-on='true'] {
    background: ${({ theme }) => theme.colors.success};
  }

  &:focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.accent};
    outline-offset: 2px;
  }

  &:focus:not(:focus-visible) {
    outline: none;
  }

  &[data-on='true']::after {
    transform: translateX(${u(1.7)});
  }
`;

/** Options side by side, one chosen: a thermostat's modes, a speed. */
export const StyledSegments = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${u(0.5)};

  button {
    ${({ theme }) => glass(theme.surface.base)}
    ${pressable}
    box-shadow: none;
    min-height: ${u(3)};
    padding: 0 ${u(1.1)};
    border-radius: ${u(1.5)};
    font-size: ${u(1)};
    font-weight: 500;
    display: inline-flex;
    align-items: center;
    gap: ${u(0.4)};
  }

  button[aria-pressed='true'] {
    background-color: color-mix(in srgb, var(--tint, #4aa8e0) 26%, transparent);
    border-color: color-mix(in srgb, var(--tint, #4aa8e0) 50%, transparent);
    color: var(--bmd-strong);
  }
`;

export const StyledLabel = styled.div`
  font-size: ${u(0.95)};
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.text.muted};
  padding: 0 ${u(0.2)};
`;

/** Wide cards one under the other: appliances, cinemas. */
export const StyledColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${u(0.8)};
`;
