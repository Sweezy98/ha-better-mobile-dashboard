import { css } from 'styled-components';
import { u } from './theme';

/**
 * Frosted glass, the surface every card, tile, sheet and the bottom bar is
 * made of -- Better Wall Dashboard's: a tint over what is behind, a sheen in
 * the top left corner, a hairline edge and a highlight along the top.
 *
 * `--own-sheen` is a variable so a tile that is on can tint its sheen in
 * its own colour (`--on-color`).
 */
export const glass = (base: string, blur = 0) => css`
  background-color: ${base};
  --own-sheen: radial-gradient(circle at 0 0, rgba(255, 255, 255, 0.075), rgba(255, 255, 255, 0) 190px);
  background-image: var(--own-sheen);
  ${blur ? `backdrop-filter: blur(${blur}px) saturate(140%); -webkit-backdrop-filter: blur(${blur}px) saturate(140%);` : ''}
  border: 1px solid rgba(255, 255, 255, 0.08);
  /* The fill and its sheen stop inside the edge: painted under it, the
     sheen washed the hairline out on the left, where it is brightest, and
     the card looked cut off there. */
  background-clip: padding-box;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.1),
    0 4px 16px rgba(0, 0, 0, 0.28);
  box-sizing: border-box;
`;

export const card = css`
  ${({ theme }) => glass(theme.surface.base)}
  border-radius: ${u(1.4)};
`;

/** A tile whose entity is on: a shade clearer, the sheen in its colour. */
export const onSheen = css`
  &[data-on='true'] {
    background-color: ${({ theme }) => theme.surface.on};
    --own-sheen: radial-gradient(
      circle at 0 0,
      color-mix(in srgb, var(--on-color, ${({ theme }) => theme.colors.warm}) 12%, transparent),
      transparent 130px
    );
  }
`;

/**
 * Pressed feedback. Hover only where there is a pointer that hovers: on a
 * phone `:hover` sticks to whatever was tapped last.
 */
export const pressable = css`
  transition:
    background-color 0.2s ease,
    transform 0.12s ease;
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;

  @media (hover: hover) {
    &:hover:not(:disabled) {
      background-color: ${({ theme }) => theme.surface.hover};
    }
  }

  &:active:not(:disabled) {
    transform: scale(0.97);
  }
`;
