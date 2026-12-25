import { describe, expect, it } from 'vitest';
import { importWall, wallDashboards } from './importWall';
import { DEFAULT_CONFIG } from '../layout/types';

/** The shape of Graz's wall dashboard, cut down. */
const WALL = {
  dashboards: {
    default: {
      id: 'default',
      name: 'Gang',
      sidebar: {
        status: {
          icons: [
            { id: 'a', entity: 'input_boolean.absentmode', name: 'Abwesenheitsmodus', icon: '' },
            { id: 'b', entity: 'switch.zigbee2mqtt_bridge_permit_join', name: '', icon: '' },
          ],
        },
        climate: { temperature: 'sensor.aussen_temperature', humidity: 'sensor.aussen_humidity', hours: 24 },
        openings: ['sensor.balkontur_esszimmer', 'binary_sensor.fensterkontak_schlafzimmer_contact'],
        travel: { entity: 'sensor.home_to_work', name: '', map_url: '', maps_api_key: 'key', work_zone: '', work_address: '' },
        quick_actions: [{ id: 'q', entity: 'input_boolean.night_mode', name: 'Nachtmodus', icon: '', rules: [] }],
        weather: { entity: 'weather.forecast_home', temperature: 'sensor.aussen_temperature' },
        system: [{ id: 's', entity: 'sensor.system_monitor_prozessornutzung', name: 'CPU', icon: '' }],
        system_buttons: [{ id: 'z', entity: 'switch.zigbee2mqtt_bridge_permit_join', name: 'Zigbee Join' }],
        batteries: { threshold: 20, hidden: ['sensor.pixel_10_pro_battery_level'] },
      },
      pages: [
        {
          sections: [
            {
              name: 'Wohnzimmer',
              tiles: [
                {
                  type: 'better_lighting',
                  entity: 'light.wohnzimmer',
                  options: { hidden_scenes: ['Romance'], button_entity: 'switch.home_cinema' },
                },
              ],
            },
            { name: 'Media', tiles: [{ type: 'media', entity: 'media_player.avc_x6500h', options: { speakers: '7.4.4' } }] },
            { name: 'Geräte', tiles: [{ type: 'dishwasher', entity: 'sensor.siemens_dishwasher_betriebszustand', options: {} }] },
          ],
        },
      ],
      buttons: [
        { name: 'Intercom', opens: 'intercom', entity: 'camera.fermax' },
        { name: 'Music Assistant', opens: 'music_assistant', entity: 'media_player.shield_tv_2' },
      ],
    },
  },
};

describe('importing the wall dashboard', () => {
  it('lists the dashboards to import from', () => {
    expect(wallDashboards(WALL)).toEqual([{ id: 'default', name: 'Gang' }]);
  });

  it('carries over what both dashboards have', () => {
    const { config, found } = importWall(DEFAULT_CONFIG, WALL);
    expect(config.home.status.map(badge => badge.entity)).toEqual(['input_boolean.absentmode', 'switch.zigbee2mqtt_bridge_permit_join']);
    expect(config.openings).toEqual(['sensor.balkontur_esszimmer', 'binary_sensor.fensterkontak_schlafzimmer_contact']);
    expect(config.home.weather).toBe('weather.forecast_home');
    expect(config.home.outside).toEqual(['sensor.aussen_temperature', 'sensor.aussen_humidity']);
    expect(config.home.travel.entity).toBe('sensor.home_to_work');
    expect(config.home.travel.maps_api_key).toBe('key');
    expect(config.home.quick_actions).toEqual(['input_boolean.night_mode']);
    expect(config.home.quick_action_names).toEqual({ 'input_boolean.night_mode': 'Nachtmodus' });
    expect(config.system.stats).toEqual(['sensor.system_monitor_prozessornutzung']);
    expect(config.system.zigbee).toEqual(['switch.zigbee2mqtt_bridge_permit_join']);
    expect(config.hidden_entities).toEqual(['sensor.pixel_10_pro_battery_level']);
    expect(config.rooms.lighting['light.wohnzimmer']).toEqual({ hidden_scenes: ['Romance'], button: 'switch.home_cinema' });
    expect(config.media.cinemas).toEqual([{ entity: 'media_player.avc_x6500h', name: 'Media', options: { speakers: '7.4.4' } }]);
    expect(config.media.music_assistant).toBe('media_player.shield_tv_2');
    expect(config.appliances).toEqual(['sensor.siemens_dishwasher_betriebszustand']);
    // The intercom is found by itself, doors and all.
    expect(config.intercom.cameras).toEqual([]);
    expect(found.sort()).toEqual(['appliances', 'home', 'media', 'openings', 'rooms', 'system']);
  });

  it('adds what is missing and keeps what is there, so importing twice changes nothing', () => {
    const once = importWall(DEFAULT_CONFIG, WALL).config;
    expect(importWall(once, WALL).config).toEqual(once);
  });
});
