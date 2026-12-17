import type { DetailedHTMLProps, HTMLAttributes } from 'react';

type Element<P> = DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & P;

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'ha-icon': Element<{ icon?: string }>;
      'ha-state-icon': Element<{ hass?: unknown; stateObj?: unknown; icon?: string }>;
    }
  }
}
