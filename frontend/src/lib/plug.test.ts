import { describe, expect, it } from 'vitest';
import { isPlugStatus, plugState, powerScale } from './plug';

const RUNNING = {
  appliance_id: 'dishwasher',
  power_entity: 'sensor.plug_power',
  kind: 'dishwasher',
  program: 'Normal 55 °C',
  program_number: 1,
  phase: 'rinse',
  progress: 55,
  remaining: 71,
  finish: '2026-12-25T15:48:00+00:00',
  elapsed: 84,
  energy: 640,
  confidence: 0.93,
  learned_runs: 6,
  learned_programs: 1,
};

describe('plug appliances', () => {
  it('knows its own sensor', () => {
    expect(isPlugStatus(RUNNING)).toBe(true);
    expect(isPlugStatus({ friendly_name: 'x' })).toBe(false);
  });

  it('reads a run under way', () => {
    const view = plugState('running', RUNNING);
    expect(view.status).toBe('running');
    expect(view.program).toBe('Normal 55 °C');
    expect(view.phase).toBe('rinse');
    expect(view.remaining).toBe(71);
    expect(view.at?.toISOString()).toBe('2026-12-25T15:48:00.000Z');
    expect(view.info.learning).toBe(false);
  });

  it('is still learning when no program is recognised', () => {
    const view = plugState('running', { ...RUNNING, program: null, program_number: null, remaining: null, finish: null });
    expect(view.info.learning).toBe(true);
    expect(view.remaining).toBeNull();
    expect(view.at).toBeNull();
  });

  it('is done, with its last run, once finished', () => {
    const view = plugState('finished', {
      ...RUNNING,
      last_run: { end: '2026-12-25T15:47:00+00:00', minutes: 153, energy: 1051, program: 'Normal 55 °C', program_number: 1 },
    });
    expect(view.status).toBe('finished');
    expect(view.progress).toBe(100);
    expect(view.remaining).toBeNull();
    expect(view.info.lastRun?.minutes).toBe(153);
  });

  it('draws low watts where they can be seen', () => {
    expect(powerScale(2000, 2000)).toBe(1);
    expect(powerScale(50, 2000)).toBeGreaterThan(0.15);
    expect(powerScale(-3, 2000)).toBe(0);
  });
});
