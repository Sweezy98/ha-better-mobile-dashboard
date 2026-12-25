/**
 * A made-up house, for the dev server's `?mock` and for screenshots: no
 * Home Assistant needed. Services change its states as the real thing
 * would, closely enough to see the dashboard respond.
 */
import { PLUG_MINUTES, PLUG_NOW, PLUG_PHASES, PLUG_TEMPLATE } from './plugRun';
import type { Connection } from 'home-assistant-js-websocket';
import type { AreaEntry, DeviceEntry, EntityEntry, FloorEntry, Hass, HassEntity } from '../ha/types';
import { DEFAULT_CONFIG, DEFAULT_PERSONAL, type Config, type Personal } from '../layout/types';

const now = new Date();
const ago = (minutes: number) => new Date(now.getTime() - minutes * 60_000).toISOString();

const floors: Record<string, FloorEntry> = {
  upstairs: { floor_id: 'upstairs', name: 'Upstairs', level: 1, icon: 'mdi:home-floor-1' },
  ground: { floor_id: 'ground', name: 'Ground floor', level: 0, icon: 'mdi:home-floor-0' },
};

const area = (area_id: string, name: string, icon: string, floor_id: string): AreaEntry => ({
  area_id,
  name,
  icon,
  floor_id,
  picture: null,
});
const areas: Record<string, AreaEntry> = {
  living_room: area('living_room', 'Living room', 'mdi:sofa', 'ground'),
  kitchen: area('kitchen', 'Kitchen', 'mdi:countertop', 'ground'),
  hallway: area('hallway', 'Hallway', 'mdi:door', 'ground'),
  bedroom: area('bedroom', 'Bedroom', 'mdi:bed-king', 'upstairs'),
  office: area('office', 'Office', 'mdi:desk', 'upstairs'),
  bathroom: area('bathroom', 'Bathroom', 'mdi:shower', 'upstairs'),
  // Nothing in it: the rooms list leaves it out.
  storage: area('storage', 'Storage', 'mdi:package-variant', 'ground'),
};

const states: Record<string, HassEntity> = {};
const entities: Record<string, EntityEntry> = {};
const devices: Record<string, DeviceEntry> = {};

function add(
  entity_id: string,
  state: string,
  attributes: HassEntity['attributes'],
  where: { area?: string; device?: string; platform?: string; key?: string; category?: 'diagnostic' | 'config' } = {}
) {
  states[entity_id] = { entity_id, state, attributes, last_changed: ago(Math.round(Math.random() * 300)), last_updated: ago(1) };
  entities[entity_id] = {
    entity_id,
    area_id: where.device ? null : (where.area ?? null),
    device_id: where.device ?? null,
    platform: where.platform ?? 'demo',
    translation_key: where.key,
    entity_category: where.category ?? null,
  };
  if (where.device && !devices[where.device]) {
    devices[where.device] = {
      id: where.device,
      area_id: where.area ?? null,
      name: where.device === 'miele_dishwasher' ? 'Miele dishwasher' : where.device,
      name_by_user: null,
    };
  }
}

const light = (id: string, name: string, areaId: string, on: boolean, brightness = 180, rgb?: number[]) =>
  add(
    `light.${id}`,
    on ? 'on' : 'off',
    {
      friendly_name: name,
      supported_color_modes: rgb ? ['rgb', 'color_temp'] : ['brightness'],
      ...(on ? { brightness, ...(rgb ? { rgb_color: rgb } : {}) } : {}),
      min_color_temp_kelvin: 2200,
      max_color_temp_kelvin: 6500,
    },
    { area: areaId }
  );

light('living_room_ceiling', 'Living room Ceiling light', 'living_room', true, 200);
light('living_room_floor_lamp', 'Living room Floor lamp', 'living_room', true, 90, [255, 120, 60]);
light('kitchen_spots', 'Kitchen Spots', 'kitchen', false);
light('kitchen_counter', 'Kitchen Counter strip', 'kitchen', true, 160);
light('bedroom_bedside', 'Bedroom Bedside lamp', 'bedroom', false);
light('bedroom_ceiling', 'Bedroom Ceiling', 'bedroom', false);
light('office_desk', 'Office Desk lamp', 'office', true, 230);
light('hallway', 'Hallway Light', 'hallway', false);
add(
  'light.living_room',
  'on',
  {
    friendly_name: 'Living room',
    bl_room_id: '01JMOCK',
    // Better Lighting's own lights have no area: the room is where its lamps are.
    entity_id: ['light.living_room_ceiling'],
    brightness: 170,
    supported_color_modes: ['color_temp'],
    bl_adaptive: false,
    bl_presence: true,
    bl_held_by_hand: true,
    bl_off_at: new Date(now.getTime() + 8 * 60_000).toISOString(),
  },
  { device: 'bl_living', platform: 'better_lighting' }
);
add(
  'select.living_room_scene',
  'Relax',
  { friendly_name: 'Living room Scene', options: ['Bright', 'Relax', 'Romance', 'TV', 'Night'] },
  { area: 'living_room', device: 'bl_living', platform: 'better_lighting' }
);
// A second Better Lighting room whose lamp stands in the living room too.
add(
  'light.reading_corner',
  'off',
  {
    friendly_name: 'Reading corner',
    bl_room_id: '01JMOCK2',
    entity_id: ['light.living_room_floor_lamp'],
    supported_color_modes: ['color_temp'],
    bl_adaptive: true,
    bl_presence: true,
  },
  { device: 'bl_reading', platform: 'better_lighting' }
);
add(
  'select.reading_corner_scene',
  'Adaptive',
  { friendly_name: 'Reading corner Scene', options: ['Adaptive', 'Read', 'Cosy'] },
  { device: 'bl_reading', platform: 'better_lighting' }
);
add('switch.coffee_machine', 'on', { friendly_name: 'Kitchen Coffee machine', device_class: 'outlet' }, { area: 'kitchen' });
add('fan.bedroom', 'off', { friendly_name: 'Bedroom Ceiling fan', percentage: 0, percentage_step: 33 }, { area: 'bedroom' });

const sensor = (id: string, name: string, areaId: string, deviceClass: string, value: string, unit: string) =>
  add(
    `sensor.${id}`,
    value,
    { friendly_name: name, device_class: deviceClass, unit_of_measurement: unit, state_class: 'measurement' },
    { area: areaId }
  );
sensor('living_room_temperature', 'Living room Temperature', 'living_room', 'temperature', '21.4', '°C');
sensor('living_room_humidity', 'Living room Humidity', 'living_room', 'humidity', '46', '%');
sensor('kitchen_temperature', 'Kitchen Temperature', 'kitchen', 'temperature', '22.1', '°C');
sensor('bedroom_temperature', 'Bedroom Temperature', 'bedroom', 'temperature', '19.2', '°C');
sensor('bedroom_humidity', 'Bedroom Humidity', 'bedroom', 'humidity', '51', '%');
sensor('office_temperature', 'Office Temperature', 'office', 'temperature', '20.6', '°C');
sensor('office_co2', 'Office CO2', 'office', 'carbon_dioxide', '820', 'ppm');
sensor('bathroom_temperature', 'Bathroom Temperature', 'bathroom', 'temperature', '23.0', '°C');
sensor('bathroom_humidity', 'Bathroom Humidity', 'bathroom', 'humidity', '68', '%');

add(
  'climate.living_room',
  'heat',
  {
    friendly_name: 'Living room Thermostat',
    hvac_modes: ['off', 'heat', 'auto'],
    hvac_action: 'heating',
    temperature: 22,
    current_temperature: 21.4,
    min_temp: 7,
    max_temp: 30,
    target_temp_step: 0.5,
  },
  { area: 'living_room' }
);
add(
  'climate.bedroom',
  'heat',
  {
    friendly_name: 'Bedroom Thermostat',
    hvac_modes: ['off', 'heat'],
    hvac_action: 'idle',
    temperature: 19,
    current_temperature: 19.2,
    min_temp: 7,
    max_temp: 30,
  },
  { area: 'bedroom' }
);
add(
  'cover.living_room_blinds',
  'open',
  { friendly_name: 'Living room Blinds', device_class: 'blind', current_position: 70, supported_features: 15 },
  { area: 'living_room' }
);
add(
  'cover.bedroom_shutter',
  'closed',
  { friendly_name: 'Bedroom Shutter', device_class: 'shutter', current_position: 0, supported_features: 15 },
  { area: 'bedroom' }
);
add('cover.garage_door', 'closed', { friendly_name: 'Garage door', device_class: 'garage', supported_features: 3 }, { area: 'hallway' });
add(
  'media_player.living_room_speaker',
  'playing',
  {
    friendly_name: 'Living room Speaker',
    media_title: 'Clair de Lune',
    media_artist: 'Claude Debussy',
    volume_level: 0.32,
    supported_features: 4 | 8 | 16 | 32 | 128 | 256 | 1 | 16384,
  },
  { area: 'living_room' }
);
add(
  'media_player.bedroom_tv',
  'off',
  { friendly_name: 'Bedroom TV', device_class: 'tv', supported_features: 128 | 256 },
  { area: 'bedroom' }
);
add('binary_sensor.office_window', 'on', { friendly_name: 'Office Window', device_class: 'window' }, { area: 'office' });
add('binary_sensor.bedroom_window', 'off', { friendly_name: 'Bedroom Window', device_class: 'window' }, { area: 'bedroom' });
add('binary_sensor.front_door', 'off', { friendly_name: 'Front door', device_class: 'door' }, { area: 'hallway' });
add('binary_sensor.hallway_motion', 'on', { friendly_name: 'Hallway Motion', device_class: 'motion' }, { area: 'hallway' });
add('binary_sensor.kitchen_motion', 'off', { friendly_name: 'Kitchen Motion', device_class: 'motion' }, { area: 'kitchen' });
add('lock.back_door', 'locked', { friendly_name: 'Back door', supported_features: 0 }, { area: 'hallway' });
add(
  'alarm_control_panel.house',
  'disarmed',
  { friendly_name: 'House alarm', supported_features: 1 | 2 | 4, code_format: 'number', code_arm_required: false },
  {}
);
add('vacuum.robot', 'docked', { friendly_name: 'Robot vacuum' }, { area: 'living_room' });
add('scene.movie_night', 'unknown', { friendly_name: 'Movie night', icon: 'mdi:movie-open' }, {});
add('scene.good_morning', 'unknown', { friendly_name: 'Good morning', icon: 'mdi:weather-sunset-up' }, {});
add('script.leave_home', 'off', { friendly_name: 'Leave home', icon: 'mdi:exit-run' }, {});
add('input_boolean.guest_mode', 'off', { friendly_name: 'Guest mode', icon: 'mdi:account-multiple' }, {});

// The doorbell: an event, a camera and a lock on one device.
add(
  'event.front_door_ring',
  ago(42),
  { friendly_name: 'Front door Ring', device_class: 'doorbell' },
  { device: 'Front door intercom', area: 'hallway' }
);
add(
  'camera.front_door',
  'idle',
  { friendly_name: 'Front door Camera', entity_picture: '/mock-camera.svg' },
  { device: 'Front door intercom', area: 'hallway' }
);
add(
  'lock.front_door',
  'locked',
  { friendly_name: 'Front door Door opener', supported_features: 1 },
  { device: 'Front door intercom', area: 'hallway' }
);
add('camera.garden', 'idle', { friendly_name: 'Garden', entity_picture: '/mock-camera.svg' }, {});

add(
  'weather.home',
  'partlycloudy',
  {
    friendly_name: 'Home',
    temperature: 4.2,
    temperature_unit: '°C',
    humidity: 81,
    wind_speed: 12,
    wind_speed_unit: 'km/h',
    supported_features: 3,
    pressure: 1013,
    pressure_unit: 'hPa',
    wind_bearing: 240,
    uv_index: 1,
  },
  {}
);
add('weather.left_unset', 'unknown', { friendly_name: 'Strassgang' }, {});
add('sun.sun', 'above_horizon', { friendly_name: 'Sun' }, {});
add('person.jakob', 'home', { friendly_name: 'Jakob' }, {});
add('person.anna', 'not_home', { friendly_name: 'Anna' }, {});
add(
  'update.home_assistant_core',
  'on',
  { friendly_name: 'Home Assistant Core', title: 'Home Assistant Core', installed_version: '2026.12.1', latest_version: '2026.12.2' },
  { category: 'config' }
);
add(
  'sensor.outside_temperature',
  '3.4',
  { friendly_name: 'Outside Temperature', device_class: 'temperature', unit_of_measurement: '°C' },
  {}
);
add('sensor.outside_humidity', '86', { friendly_name: 'Outside Humidity', device_class: 'humidity', unit_of_measurement: '%' }, {});
add('sensor.next_waste', 'Morgen', { friendly_name: 'Next Bio waste', icon: 'mdi:delete-empty' }, {});
add('binary_sensor.garage_door', 'on', { friendly_name: 'Garage door', device_class: 'garage_door' }, { area: 'hallway' });
add('sensor.balcony_door', 'tilted', { friendly_name: 'Balcony door', icon: 'mdi:door' }, { area: 'living_room' });
add('sensor.home_to_work', '23', { friendly_name: 'Home to work', unit_of_measurement: 'min', device_class: 'duration' }, {});
// A dishwasher that is not smart, behind a plug: WashData's sensors on its device.
add(
  'sensor.miele_dishwasher_power',
  '17.2',
  { friendly_name: 'Dishwasher plug Power', device_class: 'power', unit_of_measurement: 'W' },
  { area: 'kitchen' }
);
{
  const washdata = (entityId: string, key: string, state: string, attributes: HassEntity['attributes'] = {}) =>
    add(entityId, state, attributes, { area: 'kitchen', device: 'miele_dishwasher', platform: 'ha_washdata', key });
  const started = new Date(Date.now() - 84 * 60_000).toISOString();
  washdata('sensor.miele_dishwasher_state', 'washer_state', 'running', {
    friendly_name: 'Miele dishwasher State',
    icon: 'mdi:dishwasher',
    device_class: 'enum',
    sub_state: 'Running',
    started_at: started,
  });
  washdata('sensor.miele_dishwasher_program', 'washer_program', 'Normal 55 °C', {
    friendly_name: 'Miele dishwasher Program',
    reference_profile: {
      points: PLUG_TEMPLATE.map((watts, minute) => [minute * 60, watts]),
      duration_s: PLUG_MINUTES * 60,
      cycle_count: 6,
    },
    phase_ranges: PLUG_PHASES.map(([start, end, name]) => ({ name, start: start * 60, end: end * 60, description: '' })),
  });
  washdata('sensor.miele_dishwasher_time_remaining', 'time_remaining', '69', {
    friendly_name: 'Miele dishwasher Time remaining',
    unit_of_measurement: 'min',
    device_class: 'duration',
  });
  washdata('sensor.miele_dishwasher_total_duration', 'total_duration', '153', { unit_of_measurement: 'min', device_class: 'duration' });
  washdata('sensor.miele_dishwasher_cycle_progress', 'cycle_progress', '55', { unit_of_measurement: '%', projected_energy_kwh: 1.05 });
  washdata('sensor.miele_dishwasher_current_phase', 'current_phase', 'Final rinse', {});
  washdata('sensor.miele_dishwasher_current_power', 'current_power', '17.2', { unit_of_measurement: 'W', device_class: 'power' });
  washdata('sensor.miele_dishwasher_cycle_count', 'cycle_count', '7', { unit_of_measurement: 'cycles' });
  washdata('sensor.miele_dishwasher_last_cycle_start', 'last_cycle_start', ago(26 * 60), { device_class: 'timestamp' });
  washdata('sensor.miele_dishwasher_last_cycle_duration', 'last_cycle_duration', '154', { unit_of_measurement: 'min' });
  washdata('sensor.miele_dishwasher_last_cycle_energy', 'last_cycle_energy', '1.06', { unit_of_measurement: 'kWh' });
  devices.miele_dishwasher.config_entries = ['washdata_miele'];
  devices.miele_dishwasher.manufacturer = 'WashData';
}
// The house's water meter, priced in the energy dashboard by an entity, and the cost sensor Home Assistant makes for it.
add(
  'sensor.water_meter',
  '310.095',
  { friendly_name: 'Water meter', device_class: 'water', unit_of_measurement: 'm³', state_class: 'total' },
  {}
);
add('sensor.water_price', '3.454', { friendly_name: 'Water price', device_class: 'monetary', unit_of_measurement: 'EUR/m³' }, {});
add(
  'sensor.water_meter_cost',
  '1.27',
  { friendly_name: 'Water meter cost', device_class: 'monetary', unit_of_measurement: 'EUR', last_reset: ago(30 * 24 * 60) },
  {}
);
add('switch.zigbee2mqtt_bridge_permit_join', 'off', { friendly_name: 'Zigbee2MQTT Bridge Permit join' }, {});
add(
  'sensor.washer_operation_state',
  'ready',
  { friendly_name: 'Washer Operation state' },
  { area: 'bathroom', device: 'washer', platform: 'homeconnect_ws', key: 'sensor_operation_state' }
);
add(
  'switch.washer_power',
  'on',
  { friendly_name: 'washer Power' },
  { area: 'bathroom', device: 'washer', platform: 'homeconnect_ws', key: 'switch_power_state' }
);
add(
  'select.washer_program',
  'laundrycare_washer_program_cotton_cotton_cotton',
  {
    friendly_name: 'washer Program',
    options: [
      'laundrycare_washer_program_cotton_cotton_cotton',
      'laundrycare_washer_program_easycare',
      'laundrycare_washer_program_mix',
      'laundrycare_washer_program_wool',
      'laundrycare_washer_program_quick15',
    ],
  },
  { area: 'bathroom', device: 'washer', platform: 'homeconnect_ws', key: 'select_program' }
);
add(
  'select.washer_temperature',
  'gc40',
  { friendly_name: 'washer Temperature', options: ['cold', 'gc20', 'gc30', 'gc40', 'gc60', 'gc90'] },
  { area: 'bathroom', device: 'washer', platform: 'homeconnect_ws', key: 'select_laundry_option_temperature' }
);
add(
  'select.washer_spin',
  'rpm1400',
  { friendly_name: 'washer Spin', options: ['off', 'rpm400', 'rpm800', 'rpm1200', 'rpm1400', 'rpm1600'] },
  { area: 'bathroom', device: 'washer', platform: 'homeconnect_ws', key: 'select_laundry_spin_speed' }
);
add(
  'switch.washer_prewash',
  'off',
  { friendly_name: 'washer Prewash' },
  { area: 'bathroom', device: 'washer', platform: 'homeconnect_ws', key: 'switch_prewash' }
);
add(
  'switch.washer_speedperfect',
  'on',
  { friendly_name: 'washer SpeedPerfect' },
  { area: 'bathroom', device: 'washer', platform: 'homeconnect_ws', key: 'switch_speed_perfect' }
);
add(
  'switch.washer_hygiene',
  'unavailable',
  { friendly_name: 'washer Hygiene steam' },
  { area: 'bathroom', device: 'washer', platform: 'homeconnect_ws', key: 'switch_hygiene' }
);
add(
  'sensor.washer_starts',
  '378',
  { friendly_name: 'washer Starts' },
  { area: 'bathroom', device: 'washer', platform: 'homeconnect_ws', key: 'sensor_count_started' }
);
add(
  'sensor.dishwasher_operation_state',
  'run',
  { friendly_name: 'Dishwasher Operation state' },
  { area: 'kitchen', device: 'dishwasher', platform: 'homeconnect_ws', key: 'sensor_operation_state' }
);
add(
  'sensor.dishwasher_progress',
  '42',
  { friendly_name: 'Dishwasher Program progress', unit_of_measurement: '%' },
  { area: 'kitchen', device: 'dishwasher', platform: 'homeconnect_ws', key: 'sensor_program_progress' }
);
add(
  'sensor.dishwasher_remaining',
  '75',
  { friendly_name: 'Dishwasher Remaining', unit_of_measurement: 'min' },
  { area: 'kitchen', device: 'dishwasher', platform: 'homeconnect_ws', key: 'sensor_remaining_program_time' }
);
add(
  'sensor.dishwasher_active_program',
  'dishcare_dishwasher_program_eco50',
  { friendly_name: 'Dishwasher Active program' },
  { area: 'kitchen', device: 'dishwasher', platform: 'homeconnect_ws', key: 'sensor_active_program' }
);
add(
  'sensor.dishwasher_phase',
  'dishcare_dishwasher_event_main_wash',
  { friendly_name: 'Dishwasher Phase' },
  { area: 'kitchen', device: 'dishwasher', platform: 'homeconnect_ws', key: 'sensor_program_phase' }
);
add('update.zigbee2mqtt', 'off', { friendly_name: 'Zigbee2MQTT', installed_version: '2.7.0', latest_version: '2.7.0' }, {});
add(
  'sensor.front_door_battery',
  '12',
  { friendly_name: 'Front door Battery', device_class: 'battery', unit_of_measurement: '%' },
  { area: 'hallway', category: 'diagnostic' }
);
add(
  'sensor.office_window_battery',
  '64',
  { friendly_name: 'Office Window Battery', device_class: 'battery', unit_of_measurement: '%' },
  { area: 'office', category: 'diagnostic' }
);
add(
  'sensor.system_monitor_processor_use',
  '7',
  { friendly_name: 'Processor use', unit_of_measurement: '%', icon: 'mdi:cpu-64-bit' },
  { platform: 'systemmonitor', key: 'processor_use' }
);
add(
  'sensor.system_monitor_memory_usage',
  '41.3',
  { friendly_name: 'Memory usage', unit_of_measurement: '%', icon: 'mdi:memory' },
  { platform: 'systemmonitor', key: 'memory_use_percent' }
);
add(
  'sensor.system_monitor_disk_usage',
  '28.7',
  { friendly_name: 'Disk usage', unit_of_measurement: '%', icon: 'mdi:harddisk' },
  { platform: 'systemmonitor', key: 'disk_use_percent' }
);
add(
  'sensor.system_monitor_processor_temperature',
  '48.5',
  { friendly_name: 'Processor temperature', unit_of_measurement: '°C', device_class: 'temperature' },
  { platform: 'systemmonitor', key: 'processor_temperature' }
);
add(
  'sensor.system_monitor_load_15m',
  '0.42',
  { friendly_name: 'Load (15 min)', icon: 'mdi:cpu-64-bit' },
  { platform: 'systemmonitor', key: 'load_15m' }
);

const LABELS: Record<string, string> = {
  on: 'On',
  off: 'Off',
  open: 'Open',
  closed: 'Closed',
  locked: 'Locked',
  unlocked: 'Unlocked',
  playing: 'Playing',
  paused: 'Paused',
  heat: 'Heat',
  auto: 'Auto',
  idle: 'Idle',
  heating: 'Heating',
  home: 'Home',
  not_home: 'Away',
  disarmed: 'Disarmed',
  armed_home: 'Armed home',
  armed_away: 'Armed away',
  docked: 'Docked',
  partlycloudy: 'Partly cloudy',
  above_horizon: 'Above horizon',
};

function formatEntityState(entity: HassEntity, state = entity.state): string {
  const domain = entity.entity_id.split('.')[0];
  if (domain === 'binary_sensor') {
    const cls = entity.attributes.device_class;
    if (cls === 'window' || cls === 'door') return state === 'on' ? 'Open' : 'Closed';
    if (cls === 'motion') return state === 'on' ? 'Detected' : 'Clear';
  }
  if (domain === 'sensor' && entity.attributes.unit_of_measurement) return `${state} ${entity.attributes.unit_of_measurement}`;
  if (domain === 'event') return new Date(state).toLocaleTimeString();
  return LABELS[state] ?? state;
}

let config: Config = {
  ...DEFAULT_CONFIG,
  home: {
    ...DEFAULT_CONFIG.home,
    outside: ['sensor.outside_temperature', 'sensor.outside_humidity'],
    status: [
      { entity: 'input_boolean.guest_mode', name: '', icon: 'mdi:account-group', when: 'on', days: 2, color: 'purple' },
      { entity: 'sensor.next_waste', name: 'Bio', icon: 'mdi:trash-can', when: 'soon', days: 2, color: 'green' },
      { entity: 'binary_sensor.garage_door', name: '', icon: '', when: 'on', days: 2, color: 'orange' },
    ],
    web: [{ name: 'Webcam', url: '/mock-camera.svg', ratio: 50 }],
    travel: { ...DEFAULT_CONFIG.home.travel, entity: 'sensor.home_to_work', name: 'To work' },
  },
  media: {
    ...DEFAULT_CONFIG.media,
    // A home cinema long enough to scroll: presets, switches, devices.
    cinemas: [
      {
        entity: 'media_player.bedroom_tv',
        name: 'Heimkino',
        options: {
          presets: ['HDMI 1', 'HDMI 2', 'Bluetooth', 'Radio', 'Spotify', 'Netflix'].map((value, index) => ({
            id: `p${index}`,
            kind: 'source',
            value,
            name: value,
          })),
          switches: ['input_boolean.guest_mode', 'switch.coffee_machine', 'switch.washer_power'].map((entity, index) => ({
            id: `s${index}`,
            entity,
          })),
          speakers: '5.1.2',
          sofa: 'l_left',
          listener: true,
          room_movable: true,
          devices: ['media_player.living_room_speaker', 'light.living_room_floor_lamp'].map((entity, index) => ({
            id: `d${index}`,
            entity,
          })),
        },
      },
    ],
  },
};
let personal: Personal = {
  ...DEFAULT_PERSONAL,
  favorites: ['light.living_room_floor_lamp', 'cover.living_room_blinds', 'climate.bedroom', 'lock.back_door'],
  quick_actions: ['scene.good_morning', 'scene.movie_night', 'script.leave_home', 'input_boolean.guest_mode'],
  quick_action_names: { 'script.leave_home': 'Leaving' },
};
let custom = false;
const view = () => ({ config, personal, custom, is_admin: new URLSearchParams(location.search).get('user') !== 'guest' });

type Listener = (message: unknown) => void;
const layoutListeners = new Set<Listener>();

let hass: Hass;
let onChange: (hass: Hass) => void = () => undefined;

function setState(entityId: string, state: string, attributes: Partial<HassEntity['attributes']> = {}) {
  const old = states[entityId];
  if (!old) return;
  hass = {
    ...hass,
    states: {
      ...hass.states,
      [entityId]: { ...old, state, attributes: { ...old.attributes, ...attributes }, last_changed: new Date().toISOString() },
    },
  };
  Object.assign(states, hass.states);
  onChange(hass);
}

function callService(
  _domain: string,
  service: string,
  data: Record<string, unknown> = {},
  target: Record<string, unknown> = {}
): Promise<unknown> {
  const raw = target.entity_id ?? data.entity_id;
  const ids = (Array.isArray(raw) ? raw : raw ? [raw] : []) as string[];
  for (const id of ids) {
    const entity = hass.states[id];
    if (!entity) continue;
    if (service === 'toggle')
      setState(id, entity.state === 'on' ? 'off' : entity.state === 'off' ? 'on' : entity.state === 'open' ? 'closed' : 'open');
    else if (service === 'turn_on')
      setState(id, 'on', data.brightness_pct ? { brightness: Math.round((Number(data.brightness_pct) / 100) * 255) } : {});
    else if (service === 'turn_off') setState(id, 'off');
    else if (service === 'lock') setState(id, 'locked');
    else if (service === 'unlock' || service === 'open') setState(id, 'unlocked');
    else if (service === 'set_temperature') setState(id, entity.state, { temperature: data.temperature });
    else if (service === 'set_hvac_mode') setState(id, String(data.hvac_mode));
    else if (service === 'media_play_pause') setState(id, entity.state === 'playing' ? 'paused' : 'playing');
    else if (service === 'volume_set') setState(id, entity.state, { volume_level: data.volume_level });
    else if (service.startsWith('alarm_arm')) setState(id, service.replace('alarm_', 'armed_').replace('armed_arm_', 'armed_'));
    else if (service === 'alarm_disarm') setState(id, 'disarmed');
    else if (service === 'set_cover_position')
      setState(id, Number(data.position) > 0 ? 'open' : 'closed', { current_position: data.position });
  }
  return Promise.resolve();
}

function history(entityIds: string[]) {
  const result: Record<string, { s: string; lu: number }[]> = {};
  for (const id of entityIds) {
    const base = Number(hass.states[id]?.state) || 20;
    const rows = [];
    for (let i = 0; i <= 96; i++) {
      const t = now.getTime() / 1000 - (96 - i) * 900;
      rows.push({ s: (base + Math.sin(i / 9 + base) * 1.2 + Math.sin(i / 3) * 0.25).toFixed(2), lu: t });
    }
    result[id] = rows;
  }
  return result;
}

const connection = {
  addEventListener: () => undefined,
  removeEventListener: () => undefined,
  subscribeMessage: (callback: Listener, message: { type: string }) => {
    if (message.type === 'better_mobile_dashboard/subscribe') {
      layoutListeners.add(callback);
      callback(view());
      return Promise.resolve(() => layoutListeners.delete(callback));
    }
    if (message.type === 'persistent_notification/subscribe') {
      callback({
        type: 'current',
        notifications: {
          backup: {
            notification_id: 'backup',
            title: 'Backup finished',
            message: 'The nightly backup completed in 4 minutes.',
            created_at: ago(95),
          },
        },
      });
    }
    if (message.type === 'weather/subscribe_forecast' && (message as { forecast_type?: string }).forecast_type === 'hourly') {
      const hours = [
        'cloudy',
        'cloudy',
        'partlycloudy',
        'rainy',
        'rainy',
        'cloudy',
        'partlycloudy',
        'clear-night',
        'clear-night',
        'cloudy',
        'cloudy',
        'fog',
      ];
      const start = Math.floor(now.getTime() / 3_600_000) * 3_600_000;
      callback({
        forecast: hours.map((condition, hour) => ({
          datetime: new Date(start + hour * 3_600_000).toISOString(),
          condition,
          temperature: 4 + Math.round(Math.sin(hour / 3) * 3),
          precipitation_probability: condition === 'rainy' ? 60 : 0,
        })),
      });
    } else if (message.type === 'weather/subscribe_forecast') {
      const conditions = ['partlycloudy', 'rainy', 'cloudy', 'sunny', 'snowy', 'sunny', 'cloudy'];
      callback({
        forecast: conditions.map((condition, day) => ({
          datetime: new Date(now.getTime() + day * 86_400_000).toISOString(),
          condition,
          temperature: 6 - day + (day % 2) * 3,
          templow: -1 - (day % 3),
          precipitation_probability: condition === 'rainy' || condition === 'snowy' ? 70 : 10,
        })),
      });
    }
    return Promise.resolve(() => undefined);
  },
} as unknown as Connection;

export function createMockHass(listener: (hass: Hass) => void): Hass {
  // Home Assistant's own light theme around the editor, as a light profile has it.
  if (new URLSearchParams(location.search).get('theme') === 'light') {
    const root = document.documentElement.style;
    root.setProperty('--primary-background-color', '#fafafa');
    root.setProperty('--secondary-background-color', '#e5e5e5');
    root.setProperty('--card-background-color', '#ffffff');
    root.setProperty('--app-header-background-color', '#ffffff');
    root.setProperty('--primary-text-color', '#212121');
    root.setProperty('--secondary-text-color', '#727272');
    root.setProperty('--divider-color', 'rgba(0, 0, 0, 0.12)');
  }
  onChange = listener;
  hass = {
    states: { ...states },
    entities,
    devices,
    areas,
    floors,
    user: { id: 'mock', name: 'Jakob Huber', is_admin: new URLSearchParams(location.search).get('user') !== 'guest' },
    language: new URLSearchParams(location.search).get('lang') ?? 'en',
    themes: { darkMode: new URLSearchParams(location.search).get('theme') !== 'light' },
    config: { unit_system: { temperature: '°C' } },
    connection,
    callService,
    callWS: <T>(message: { type: string; [key: string]: unknown }): Promise<T> => {
      switch (message.type) {
        case 'energy/get_prefs':
          return Promise.resolve({
            energy_sources: [{ type: 'water', stat_energy_from: 'sensor.water_meter', entity_energy_price: 'sensor.water_price' }],
          } as T);
        case 'energy/info':
          return Promise.resolve({ cost_sensors: { 'sensor.water_meter': 'sensor.water_meter_cost' } } as T);
        case 'recorder/statistic_during_period':
          return Promise.resolve({ change: message.statistic_id === 'sensor.water_meter_cost' ? 1.27 : 0.367 } as T);
        case 'history/history_during_period':
          return Promise.resolve(history(message.entity_ids as string[]) as T);
        case 'better_mobile_dashboard/save_personal':
          personal = message.personal as Personal;
          custom = true;
          layoutListeners.forEach(callback => callback(view()));
          return Promise.resolve({ personal } as T);
        case 'better_mobile_dashboard/save_config':
          config = message.config as Config;
          layoutListeners.forEach(callback => callback(view()));
          return Promise.resolve({ config } as T);
        case 'better_mobile_dashboard/reset_personal':
          custom = false;
          layoutListeners.forEach(callback => callback(view()));
          return Promise.resolve({ reset: true } as T);
        case 'better_mobile_dashboard/version':
          return Promise.resolve({ app: 'dev', version: '0.1.0' } as T);
        case 'ha_washdata/get_power_history':
          return Promise.resolve({
            cycle_active: true,
            cycle_elapsed_s: 84 * 60,
            live: PLUG_NOW.map((watts, minute) => [minute * 60, watts]),
            raw: [],
            restart_gaps: [],
          } as T);
        case 'ha_washdata/get_device_cycles':
          return Promise.resolve({ cycles: [{ id: 'c7' }] } as T);
        case 'ha_washdata/get_cycle_power_data':
          return Promise.resolve({
            samples: PLUG_TEMPLATE.map((watts, minute) => [minute * 60, watts]),
            expected: PLUG_TEMPLATE.map((watts, minute) => [minute * 60, watts]),
            full_duration_s: PLUG_MINUTES * 60,
          } as T);
        case 'better_mobile_dashboard/start_page':
          return Promise.resolve({ enabled: Boolean(message.enable) } as T);
        default:
          return Promise.reject(new Error(`mock: ${message.type}`));
      }
    },
    formatEntityState,
    formatEntityAttributeValue: (entity, attribute) => {
      const value = entity.attributes[attribute];
      if (attribute === 'hvac_action') return LABELS[String(value)] ?? String(value);
      if (attribute === 'humidity') return `${value} %`;
      if (attribute === 'wind_speed') return `${value} ${entity.attributes.wind_speed_unit ?? ''}`;
      return String(value);
    },
    formatEntityAttributeName: (_entity, attribute) => attribute.replace(/_/g, ' ').replace(/^./, c => c.toUpperCase()),
  };
  return hass;
}
