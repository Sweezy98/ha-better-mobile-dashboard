/**
 * What the integration stores: the house's config, set up by an admin in
 * the editor, and each user's own choices, arranged on their phone.
 *
 * Mirrors `custom_components/better_mobile_dashboard/model.py`, which is the
 * authority: it fills every default, so every field here is present. A field
 * added here must be added there first, or the backend drops it on save.
 */
export const PAGES = ['home', 'rooms', 'climate', 'security', 'media', 'intercom', 'energy', 'system'] as const;
export type PageId = (typeof PAGES)[number];

export const HOME_SECTIONS = ['glance', 'travel', 'quick_actions', 'favorites', 'appliances'] as const;
export type HomeSection = (typeof HOME_SECTIONS)[number];

export const CHIPS = ['people', 'alarm', 'openings', 'lights', 'media', 'updates', 'batteries', 'notifications'] as const;
export type ChipId = (typeof CHIPS)[number];

/**
 * A badge above the chips: a mode while it is on, a door while it is open,
 * the next bin collection while it is near. Empty name and icon for its own.
 */
export interface StatusBadge {
  entity: string;
  name: string;
  icon: string;
  when: 'on' | 'always' | 'soon';
  /** For `soon`: shown while what it counts down to is at most this many days away. */
  days: number;
  /** One of Home Assistant's colour names; empty for the dashboard's own. */
  color: string;
}

/** A home cinema: its main player, and the wall dashboard's media tile options. */
export interface Cinema {
  entity: string;
  name: string;
  options: Record<string, unknown>;
}

export interface Travel {
  entity: string;
  name: string;
  map_url: string;
  maps_api_key: string;
  work_zone: string;
  work_address: string;
}

export interface RoomLighting {
  hidden_scenes: string[];
  button: string;
}

export interface Config {
  pages: PageId[];
  hidden_pages: PageId[];
  home: {
    sections: HomeSection[];
    hidden_sections: HomeSection[];
    chips: ChipId[];
    hidden_chips: ChipId[];
    status: StatusBadge[];
    weather: string;
    outside: string[];
    travel: Travel;
    /** What a user who never changed theirs starts with. */
    quick_actions: string[];
    quick_action_names: Record<string, string>;
    favorites: string[];
  };
  rooms: { order: string[]; hidden: string[]; lighting: Record<string, RoomLighting>; show_settings: boolean };
  hidden_entities: string[];
  openings: string[];
  climate: { entities: string[] };
  security: { cameras: string[]; locks: string[] };
  media: { players: string[]; music_assistant: string; cinemas: Cinema[] };
  intercom: { cameras: string[]; doors: string[] };
  energy: { power: string[]; energy: string[]; water: string[] };
  appliances: string[];
  /** Appliances that are not smart, by the smart plug in front of them: the integration learns their programs. */
  plug_appliances: PlugApplianceConfig[];
  system: { stats: string[]; zigbee: string[] };
  battery_threshold: number;
  confirm_unlock: boolean;
}

export interface PlugApplianceConfig {
  /** Its own, kept: its sensors and learned runs are filed under it. */
  id: string;
  name: string;
  kind: 'dishwasher' | 'washer' | 'dryer';
  /** The plug's power sensor, in watts. */
  power: string;
  brand: string;
  model: string;
}

export interface Personal {
  quick_actions: string[];
  /** What a quick action says in place of its entity's name. */
  quick_action_names: Record<string, string>;
  favorites: string[];
  background: { image: string; dim: number; blur: number };
}

/** What `better_mobile_dashboard/subscribe` pushes. */
export interface DashboardView {
  config: Config;
  personal: Personal;
  /** Whether `personal` is the user's own, rather than the admin's start. */
  custom: boolean;
  is_admin: boolean;
}

export const DEFAULT_CONFIG: Config = {
  pages: [...PAGES],
  hidden_pages: [],
  home: {
    sections: [...HOME_SECTIONS],
    hidden_sections: [],
    chips: [...CHIPS],
    hidden_chips: [],
    status: [],
    weather: '',
    outside: [],
    travel: { entity: '', name: '', map_url: '', maps_api_key: '', work_zone: '', work_address: '' },
    quick_actions: [],
    quick_action_names: {},
    favorites: [],
  },
  rooms: { order: [], hidden: [], lighting: {}, show_settings: false },
  hidden_entities: [],
  openings: [],
  climate: { entities: [] },
  security: { cameras: [], locks: [] },
  media: { players: [], music_assistant: '', cinemas: [] },
  intercom: { cameras: [], doors: [] },
  energy: { power: [], energy: [], water: [] },
  appliances: [],
  plug_appliances: [],
  system: { stats: [], zigbee: [] },
  battery_threshold: 20,
  confirm_unlock: true,
};

export const DEFAULT_PERSONAL: Personal = {
  quick_actions: [],
  quick_action_names: {},
  favorites: [],
  background: { image: '', dim: 0.8, blur: 0 },
};
