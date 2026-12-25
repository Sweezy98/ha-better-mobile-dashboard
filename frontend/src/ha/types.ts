/**
 * The parts of Home Assistant's frontend `hass` object this dashboard reads.
 *
 * A panel is handed that object by Home Assistant on every change in the
 * house. It carries the states, the registries (areas, floors, devices and
 * the entity display registry) and Home Assistant's own formatters, which
 * speak the user's language and units -- so a state reads on the phone the
 * way it reads everywhere else in Home Assistant.
 */
import type { Connection, MessageBase } from 'home-assistant-js-websocket';

export type Attributes = Record<string, unknown> & {
  friendly_name?: string;
  icon?: string;
  device_class?: string;
  unit_of_measurement?: string;
  entity_picture?: string;
  supported_features?: number;
};

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Attributes;
  last_changed: string;
  last_updated: string;
}

export interface EntityEntry {
  entity_id: string;
  name?: string | null;
  icon?: string | null;
  device_id?: string | null;
  area_id?: string | null;
  platform?: string;
  translation_key?: string;
  entity_category?: 'config' | 'diagnostic' | null;
  hidden?: boolean;
  display_precision?: number;
}

export interface DeviceEntry {
  id: string;
  area_id: string | null;
  name: string | null;
  name_by_user: string | null;
  model?: string | null;
  manufacturer?: string | null;
  via_device_id?: string | null;
  entry_type?: string | null;
  config_entries?: string[];
  primary_config_entry?: string | null;
}

export interface AreaEntry {
  area_id: string;
  name: string;
  icon: string | null;
  floor_id: string | null;
  picture: string | null;
  temperature_entity_id?: string | null;
  humidity_entity_id?: string | null;
}

export interface FloorEntry {
  floor_id: string;
  name: string;
  level: number | null;
  icon: string | null;
}

export interface HassUser {
  id: string;
  name: string;
  is_admin: boolean;
  is_owner?: boolean;
}

export interface Hass {
  states: Record<string, HassEntity>;
  entities: Record<string, EntityEntry>;
  devices: Record<string, DeviceEntry>;
  areas: Record<string, AreaEntry>;
  floors: Record<string, FloorEntry>;
  user?: HassUser;
  language: string;
  locale?: { language: string; time_format?: string };
  /** The user's theme as Home Assistant resolved it: dark, light, or the system's (Auto). */
  themes?: { darkMode?: boolean };
  config: {
    unit_system: { temperature: string };
    time_zone?: string;
    currency?: string;
    location_name?: string;
    latitude?: number;
    longitude?: number;
  };
  connection: Connection;
  callService(domain: string, service: string, data?: Record<string, unknown>, target?: Record<string, unknown>): Promise<unknown>;
  callWS<T>(message: MessageBase): Promise<T>;
  /** Home Assistant's own formatting, in the user's language and units (2023.9+). */
  formatEntityState?(entity: HassEntity, state?: string): string;
  formatEntityAttributeValue?(entity: HassEntity, attribute: string, value?: unknown): string;
  formatEntityAttributeName?(entity: HassEntity, attribute: string): string;
  hassUrl?(path?: string): string;
}
