import { describe, expect, it } from 'vitest';
import { costStatistics, costToday, metersFromPrefs } from './EnergyPage';

// As Bad Aussee's energy dashboard has it: a grid in the 2026 shape, priced by a number, and water priced by an entity.
const prefs = {
  energy_sources: [
    {
      type: 'grid',
      stat_energy_from: 'sensor.smartmeter_energy_a',
      stat_energy_to: 'sensor.smartmeter_energy_a_2',
      stat_cost: null,
      entity_energy_price: null,
      number_energy_price: 0.2614,
    },
    {
      type: 'water',
      stat_energy_from: 'sensor.diehl_hydrus_1_3_wasserverbrauch',
      stat_cost: null,
      entity_energy_price: 'sensor.wassergebuhr',
    },
  ],
  device_consumption: [{ stat_consumption: 'sensor.server_energy', name: 'Server' }],
};

describe('metersFromPrefs', () => {
  it('reads a grid of either shape, water, and their prices', () => {
    const meters = metersFromPrefs(prefs);
    expect(meters.energy).toEqual(['sensor.smartmeter_energy_a']);
    expect(meters.water).toEqual(['sensor.diehl_hydrus_1_3_wasserverbrauch']);
    expect(meters.devices).toEqual(['sensor.server_energy']);
    expect(meters.prices).toEqual({
      'sensor.smartmeter_energy_a': { number: 0.2614 },
      'sensor.diehl_hydrus_1_3_wasserverbrauch': { entity: 'sensor.wassergebuhr' },
    });
    const old = metersFromPrefs({
      energy_sources: [{ type: 'grid', flow_from: [{ stat_energy_from: 'sensor.grid', stat_cost: 'sensor.grid_cost' }] }],
    });
    expect(old.energy).toEqual(['sensor.grid']);
    expect(old.prices).toEqual({ 'sensor.grid': { statCost: 'sensor.grid_cost' } });
  });
});

describe('costStatistics', () => {
  it("takes a meter's own cost statistic, else the energy integration's sensor", () => {
    expect(
      costStatistics(
        { a: { statCost: 'sensor.a_cost_own' }, b: { entity: 'sensor.price' }, c: { number: 1 } },
        { a: 'sensor.a_cost', b: 'sensor.b_cost' }
      )
    ).toEqual({ a: 'sensor.a_cost_own', b: 'sensor.b_cost' });
  });
});

describe('costToday', () => {
  it('is what the cost statistic counted, or the use times the price where it began counting today', () => {
    expect(costToday(0.367, 0.9, false, 3.454)).toBe(0.9);
    expect(costToday(0.367, 0, true, 3.454)).toBeCloseTo(1.268, 3);
    expect(costToday(undefined, 0.5, true, 3.454)).toBe(0.5);
    expect(costToday(0.367, undefined, true, null)).toBeUndefined();
  });
});
