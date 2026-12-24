/**
 * Home appliances -- a dishwasher, a washer, a dryer -- as Home Connect's
 * local integration (`homeconnect_ws`, github.com/chris-mc1/homeconnect_local_hass)
 * has them: one device, its entities known by their translation keys, which
 * names never change. Given any one of them, the rest are found on its device.
 *
 * Pure, so the rules test without Home Assistant.
 */

export const HOMECONNECT_WS = 'homeconnect_ws';

export const APPLIANCE_KINDS = ['dishwasher', 'washer', 'dryer'] as const;
export type ApplianceKind = (typeof APPLIANCE_KINDS)[number];

/** Each role by `{domain}:{translation_key}`; several where one appliance names it another way. */
const ROLES = {
  operation: ['sensor:sensor_operation_state'],
  power: ['switch:switch_power_state'],
  powerState: ['sensor:sensor_power_state'],
  door: ['binary_sensor:binary_sensor_door_state'],
  doorState: ['sensor:sensor_door_state'],
  progress: ['sensor:sensor_program_progress'],
  remaining: ['sensor:sensor_remaining_program_time'],
  estimated: ['sensor:sensor_estimated_remaining_program_time'],
  startIn: ['sensor:sensor_start_in'],
  finishIn: ['sensor:sensor_finish_in'],
  activeProgram: ['sensor:sensor_active_program'],
  program: ['select:select_program'],
  phase: ['sensor:sensor_program_phase', 'sensor:sensor_laundry_process_phase'],
  salt: ['sensor:sensor_salt'],
  rinseAid: ['sensor:sensor_rinse_aid'],
  idos1: ['sensor:sensor_laundry_status_idos1_fill_level'],
  idos2: ['sensor:sensor_laundry_status_idos2_fill_level'],
  spin: ['select:select_laundry_spin_speed', 'sensor:sensor_laundry_spin_speed'],
  temperature: ['select:select_laundry_option_temperature'],
  dryingTarget: ['select:select_laundry_drying_target'],
  start: ['button:button_start_program'],
  pause: ['button:button_pause_program'],
  resume: ['button:button_resume_program'],
  abort: ['button:button_abort_program'],
  remoteStart: ['binary_sensor:binary_remote_start_allowed'],
  connection: ['binary_sensor:connection'],
  energy: ['sensor:sensor_energy_forecast'],
  water: ['sensor:sensor_water_forecast'],
  starts: ['sensor:sensor_count_started'],
  reload: ['sensor:sensor_laundry_reload'],
  load: ['sensor:sensor_laundry_load_recommendation'],
} as const;

export type ApplianceRole = keyof typeof ROLES;

export type ApplianceEntities = Partial<Record<ApplianceRole, string>> & {
  /** Switches an appliance offers for its next run -- half load, prewash -- that are not its settings. */
  options: string[];
  /** Diagnostic warnings: a binary sensor on means something wants seeing to. */
  warnings: string[];
};

/** Diagnostic binary sensors that are news, not warnings. */
const NOT_WARNINGS = new Set(['connection', 'binary_remote_start_allowed', 'binary_sensor_program_finished', 'binary_sensor_door_state']);

export interface DisplayEntry {
  entity_id: string;
  device_id?: string;
  platform?: string;
  translation_key?: string;
  entity_category?: string | null;
  hidden?: boolean;
}

/** The appliance behind an entity, or null for one that is not Home Connect's. */
export function applianceEntities(entityId: string, registry: Record<string, DisplayEntry>): ApplianceEntities | null {
  const own = registry[entityId];
  if (!own?.device_id || own.platform !== HOMECONNECT_WS) return null;
  const found: ApplianceEntities = { options: [], warnings: [] };
  const roles = Object.keys(ROLES) as ApplianceRole[];
  for (const entry of Object.values(registry)) {
    if (entry.device_id !== own.device_id || entry.platform !== HOMECONNECT_WS || entry.hidden) continue;
    const domain = entry.entity_id.split('.')[0];
    const key = `${domain}:${entry.translation_key}`;
    const role = roles.find(name => (ROLES[name] as readonly string[]).includes(key));
    if (role) {
      // The first named way wins: the spin speed one can set over the one it reports.
      const rank = (id: string | undefined) =>
        id ? (ROLES[role] as readonly string[]).indexOf(`${id.split('.')[0]}:${registry[id]?.translation_key}`) : Infinity;
      if (!found[role] || rank(entry.entity_id) < rank(found[role])) found[role] = entry.entity_id;
      continue;
    }
    if (domain === 'switch' && !entry.entity_category) found.options.push(entry.entity_id);
    else if (domain === 'binary_sensor' && entry.entity_category === 'diagnostic' && !NOT_WARNINGS.has(entry.translation_key ?? '')) {
      found.warnings.push(entry.entity_id);
    }
  }
  found.options.sort();
  found.warnings.sort();
  return found;
}

/** What an appliance is, from its programs' names where they say: "dishcare_dishwasher_…", "laundrycare_dryer_…". */
export function applianceKind(programs: unknown, fallback: ApplianceKind): ApplianceKind {
  const text = Array.isArray(programs) ? programs.join(' ') : '';
  if (/dishwasher/.test(text)) return 'dishwasher';
  if (/laundrycare_dryer|_dryer_/.test(text)) return 'dryer';
  if (/laundrycare_washer|washerdryer|_washer_/.test(text)) return 'washer';
  return fallback;
}

/** How it is, in one word, from Home Connect's operation state. */
export type ApplianceStatus =
  'off' | 'ready' | 'delayed' | 'running' | 'paused' | 'attention' | 'finished' | 'error' | 'aborting' | 'unknown';

export function applianceStatus(operation: string | undefined, powerOn: boolean | undefined): ApplianceStatus {
  switch (operation) {
    case 'run':
      return 'running';
    case 'pause':
      return 'paused';
    case 'delayedstart':
      return 'delayed';
    case 'finished':
      return 'finished';
    case 'actionrequired':
      return 'attention';
    case 'error':
      return 'error';
    case 'aborting':
      return 'aborting';
    case 'ready':
      return powerOn === false ? 'off' : 'ready';
    case 'inactive':
      return 'off';
    default:
      return powerOn === false ? 'off' : 'unknown';
  }
}

/** Busy: the door is not to be opened, the tile is lit. */
export const isBusy = (status: ApplianceStatus) => status === 'running' || status === 'paused' || status === 'aborting';

/** A duration sensor's reading, in minutes: Home Connect reports hours ("1.25"), some integrations seconds or minutes. */
export function durationMinutes(state: string | undefined, unit: string | undefined): number | null {
  const value = Number(state);
  if (!state || !Number.isFinite(value) || value < 0) return null;
  if (unit === 's') return value / 60;
  if (unit === 'min') return value;
  if (unit === 'd') return value * 1440;
  return value * 60;
}

/** Minutes as a clock shows a duration: "1:05", "0:45". */
export function formatDuration(minutes: number): string {
  const total = Math.max(0, Math.round(minutes));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`;
}

/** A percentage reading clamped to 0..100; null for none. */
export function percent(state: string | undefined): number | null {
  const value = Number(state);
  return state && Number.isFinite(value) ? Math.max(0, Math.min(100, value)) : null;
}

/** A fill level that wants seeing to: empty or nearly so, or "poor". */
export const lowLevel = (state: string | undefined) => state === 'empty' || state === 'nearly_empty' || state === 'poor';

type Words = { en: string; de: string };

/** Programs by the last part of their key, as the appliance's own display names them. */
const PROGRAMS: Record<string, Words> = {
  eco50: { en: 'Eco 50°', de: 'Eco 50°' },
  auto2: { en: 'Auto 45–65°', de: 'Auto 45–65°' },
  auto1: { en: 'Auto 35–45°', de: 'Auto 35–45°' },
  auto3: { en: 'Auto 65–75°', de: 'Auto 65–75°' },
  intensiv70: { en: 'Intensive 70°', de: 'Intensiv 70°' },
  quick45: { en: 'Quick 45°', de: 'Schnell 45°' },
  quick65: { en: 'Quick 65°', de: 'Schnell 65°' },
  glas40: { en: 'Glass 40°', de: 'Glas 40°' },
  nightwash: { en: 'Silent', de: 'Leise' },
  machinecare: { en: 'Machine care', de: 'Maschinenpflege' },
  prerinse: { en: 'Pre-rinse', de: 'Vorspülen' },
  favorite: { en: 'Favourite', de: 'Favorit' },
  cotton: { en: 'Cotton', de: 'Baumwolle' },
  mix: { en: 'Mix', de: 'Mix' },
  easycare: { en: 'Easy care', de: 'Pflegeleicht' },
  synthetic: { en: 'Synthetics', de: 'Pflegeleicht' },
  delicatessilk: { en: 'Delicates / silk', de: 'Fein / Seide' },
  delicatessilkmp: { en: 'Delicates / silk', de: 'Fein / Seide' },
  delicates: { en: 'Delicates', de: 'Fein' },
  wool: { en: 'Wool', de: 'Wolle' },
  woolfinish: { en: 'Wool finish', de: 'Wolle finish' },
  sensitive: { en: 'Sensitive', de: 'Sensitive' },
  shirtsblouses: { en: 'Shirts', de: 'Hemden' },
  shirtblouses: { en: 'Shirts', de: 'Hemden' },
  sportfitness: { en: 'Sportswear', de: 'Sport / Fitness' },
  sportswear: { en: 'Sportswear', de: 'Sportbekleidung' },
  outdoor: { en: 'Outdoor', de: 'Outdoor' },
  darkwash: { en: 'Dark wash', de: 'Dunkle Wäsche' },
  down: { en: 'Duvets', de: 'Daunen' },
  downfeathers: { en: 'Down', de: 'Daunen' },
  drumclean: { en: 'Drum clean', de: 'Trommelreinigung' },
  drumclean70: { en: 'Drum clean', de: 'Trommelreinigung' },
  rinse: { en: 'Rinse', de: 'Spülen' },
  spindrain: { en: 'Spin / drain', de: 'Schleudern / Abpumpen' },
  steaming: { en: 'Steam', de: 'Dampf' },
  eco4060: { en: 'Eco 40–60', de: 'Eco 40–60' },
  auto30: { en: 'Auto 30°', de: 'Auto 30°' },
  auto40: { en: 'Auto 40°', de: 'Auto 40°' },
  super1530: { en: 'Super 15/30', de: 'Super 15/30' },
  super40: { en: 'Super 40', de: 'Super 40' },
  bedlinens: { en: 'Bed linen', de: 'Bettwäsche' },
  towels: { en: 'Towels', de: 'Handtücher' },
  cottoneco: { en: 'Eco cotton', de: 'Eco Baumwolle' },
  ecocottoneu23: { en: 'Eco cotton', de: 'Eco Baumwolle' },
  hygiene: { en: 'Hygiene', de: 'Hygiene' },
  timecold: { en: 'Time cold', de: 'Zeit kalt' },
  timewarm: { en: 'Time warm', de: 'Zeit warm' },
  quickcare: { en: 'Quick care', de: 'Schnellpflege' },
  depthcare: { en: 'Deep care', de: 'Tiefenpflege' },
  connecteddry: { en: 'Connected dry', de: 'Connected Trocknen' },
};

/** Phases of a run, as the appliance says them. */
const PHASES: Record<string, Words> = {
  prerinse: { en: 'Pre-rinse', de: 'Vorspülen' },
  mainwash: { en: 'Washing', de: 'Reinigen' },
  finalrinse: { en: 'Final rinse', de: 'Klarspülen' },
  drying: { en: 'Drying', de: 'Trocknen' },
  prewash: { en: 'Pre-wash', de: 'Vorwäsche' },
  washing: { en: 'Washing', de: 'Waschen' },
  heating: { en: 'Heating', de: 'Aufheizen' },
  rinsing: { en: 'Rinsing', de: 'Spülen' },
  rinsingaquasensor: { en: 'Rinsing', de: 'Spülen' },
  rinsingsoftener: { en: 'Softener rinse', de: 'Weichspülen' },
  rinsingfoam: { en: 'Rinsing foam', de: 'Schaum ausspülen' },
  rinseonly: { en: 'Rinsing', de: 'Spülen' },
  holdafterrinse: { en: 'Rinse hold', de: 'Spülstopp' },
  pumping: { en: 'Draining', de: 'Abpumpen' },
  spinning: { en: 'Spinning', de: 'Schleudern' },
  spinningfinal: { en: 'Final spin', de: 'Endschleudern' },
  intermediatespin: { en: 'Spinning', de: 'Zwischenschleudern' },
  soaking: { en: 'Soaking', de: 'Einweichen' },
  fillingdetergent: { en: 'Dosing', de: 'Dosieren' },
  detectingload: { en: 'Weighing', de: 'Beladung erkennen' },
  detectingtextile: { en: 'Sensing fabric', de: 'Textil erkennen' },
  detectingsoil: { en: 'Sensing soil', de: 'Verschmutzung erkennen' },
  cooldown: { en: 'Cooling down', de: 'Abkühlen' },
  coolingdown: { en: 'Cooling down', de: 'Abkühlen' },
  additionalcoolingdown: { en: 'Cooling down', de: 'Abkühlen' },
  guardingwrinkle: { en: 'Anti-crease', de: 'Knitterschutz' },
  lessironing: { en: 'Less ironing', de: 'Weniger Bügeln' },
  fluffing: { en: 'Fluffing', de: 'Auflockern' },
  steaming: { en: 'Steaming', de: 'Dampf' },
  steamingactive: { en: 'Steaming', de: 'Dampf' },
  hygiene: { en: 'Hygiene', de: 'Hygiene' },
  irondryreached: { en: 'Iron dry', de: 'Bügeltrocken' },
  cupboarddryreached: { en: 'Cupboard dry', de: 'Schranktrocken' },
  cupboarddryplusreached: { en: 'Cupboard dry plus', de: 'Schranktrocken plus' },
  extradryreached: { en: 'Extra dry', de: 'Extratrocken' },
  gentlydryreached: { en: 'Gently dry', de: 'Sanft trocken' },
  slightlydampreached: { en: 'Slightly damp', de: 'Leicht feucht' },
  reload: { en: 'Add laundry', de: 'Nachlegen' },
};

/** Settings of a run whose value is a key: drying targets. */
const VALUES: Record<string, Words> = {
  irondry: { en: 'Iron dry', de: 'Bügeltrocken' },
  gentledry: { en: 'Gently dry', de: 'Sanft trocken' },
  cupboarddry: { en: 'Cupboard dry', de: 'Schranktrocken' },
  cupboarddryplus: { en: 'Cupboard dry plus', de: 'Schranktrocken plus' },
  extradry: { en: 'Extra dry', de: 'Extratrocken' },
  cold: { en: 'Cold', de: 'Kalt' },
  off: { en: 'Off', de: 'Aus' },
  auto: { en: 'Auto', de: 'Auto' },
  max: { en: 'Max', de: 'Max' },
  rinsehold: { en: 'Rinse hold', de: 'Spülstopp' },
};

const lang = (language: string): 'en' | 'de' => (language.toLowerCase().startsWith('de') ? 'de' : 'en');

/** A key no list knows, made readable: "nophase" stays a word, "laundry_care" becomes "Laundry care". */
const readable = (key: string) => {
  const text = key.replace(/_/g, ' ').trim();
  return text.charAt(0).toUpperCase() + text.slice(1);
};

/**
 * A program's name from its key: "dishcare_dishwasher_program_eco50" is
 * "Eco 50°", "laundrycare_washer_program_cotton_cotton_cotton" "Cotton"; a
 * favourite is a favourite. A key no list knows is made readable.
 */
export function programName(key: string | undefined, language: string): string | undefined {
  if (!key || ['unknown', 'unavailable', 'none', ''].includes(key)) return undefined;
  const words = lang(language);
  if (/^favorite/.test(key)) {
    const number = Number(/(\d+)$/.exec(key)?.[1] ?? 1);
    return number > 1 ? `${PROGRAMS.favorite[words]} ${number}` : PROGRAMS.favorite[words];
  }
  const rest = key.replace(/^.*?_program_/, '');
  const parts = rest.split('_');
  // The most particular part that is known: the variant ("eco4060"), else the program ("cotton").
  for (const part of [...parts].reverse()) if (PROGRAMS[part]) return PROGRAMS[part][words];
  return readable(parts[parts.length - 1] ?? rest);
}

/** A phase of a run, as people say it; undefined for none. */
export function phaseName(key: string | undefined, language: string): string | undefined {
  if (!key || ['unknown', 'unavailable', 'none', 'nophase', 'anyphase', 'vacant'].includes(key)) return undefined;
  return PHASES[key]?.[lang(language)] ?? readable(key);
}

/** A run's setting as people write it: "rpm1400" is "1400 rpm", "gc40" "40 °C", "cupboarddry" "Cupboard dry". */
export function settingValue(key: string | undefined, language: string): string | undefined {
  if (!key || ['unknown', 'unavailable'].includes(key)) return undefined;
  const rpm = /^rpm(\d+)$/.exec(key);
  if (rpm) return `${rpm[1]} ${lang(language) === 'de' ? 'U/min' : 'rpm'}`;
  const celsius = /^gc(\d+)$/.exec(key);
  if (celsius) return `${celsius[1]} °C`;
  const minutes = /^min(\d+)$/.exec(key);
  if (minutes) return `${minutes[1]} min`;
  const ul = /^ul(.+)$/.exec(key);
  if (ul) return readable(ul[1]);
  return VALUES[key]?.[lang(language)] ?? readable(key);
}
