/**
 * A user's layout, as the integration stores it.
 *
 * Mirrors `custom_components/better_mobile_dashboard/model.py`, which is the
 * authority: it fills every default, so every field here is present. A field
 * added here must be added there first, or the backend drops it on save.
 */
export const PAGES = ['home', 'rooms', 'climate', 'security', 'media', 'intercom', 'system'] as const;
export type PageId = (typeof PAGES)[number];

export const HOME_SECTIONS = ['glance', 'quick_actions', 'favorites', 'active', 'rooms'] as const;
export type HomeSection = (typeof HOME_SECTIONS)[number];

export const CHIPS = ['people', 'alarm', 'openings', 'lights', 'media', 'climate', 'updates', 'batteries', 'notifications'] as const;
export type ChipId = (typeof CHIPS)[number];

export const MAX_NAV_PAGES = 5;

export interface Layout {
  pages: PageId[];
  hidden_pages: PageId[];
  home: {
    sections: HomeSection[];
    hidden_sections: HomeSection[];
    chips: ChipId[];
    hidden_chips: ChipId[];
    glance: string[];
    quick_actions: string[];
    favorites: string[];
  };
  rooms: { order: string[]; hidden: string[] };
  hidden_entities: string[];
  intercom: { cameras: string[]; doors: string[] };
  system: { stats: string[] };
  battery_threshold: number;
  confirm_unlock: boolean;
}

/** What `better_mobile_dashboard/subscribe` pushes. */
export interface LayoutView {
  layout: Layout;
  custom: boolean;
  is_admin: boolean;
}

export const DEFAULT_LAYOUT: Layout = {
  pages: [...PAGES],
  hidden_pages: [],
  home: {
    sections: [...HOME_SECTIONS],
    hidden_sections: [],
    chips: [...CHIPS],
    hidden_chips: [],
    glance: [],
    quick_actions: [],
    favorites: [],
  },
  rooms: { order: [], hidden: [] },
  hidden_entities: [],
  intercom: { cameras: [], doors: [] },
  system: { stats: [] },
  battery_threshold: 20,
  confirm_unlock: true,
};
