import { describe, expect, it } from 'vitest';
import { TABLES, translate } from './i18n';

describe('translations', () => {
  it('has every key in every language, with the same placeholders', () => {
    const english = TABLES.en;
    for (const [language, table] of Object.entries(TABLES)) {
      expect(Object.keys(table).sort(), language).toEqual(Object.keys(english).sort());
      for (const key of Object.keys(english) as (keyof typeof english)[]) {
        expect((table[key].match(/\{\w+\}/g) ?? []).sort(), `${language}.${key}`).toEqual((english[key].match(/\{\w+\}/g) ?? []).sort());
      }
    }
  });
  it('says one in the singular', () => {
    expect(translate('en', 'n_updates', { n: 1 })).toBe('1 update');
    expect(translate('en', 'n_updates', { n: 3 })).toBe('3 updates');
    expect(translate('de', 'n_heating', { n: 1 })).toBe('1 heizt');
  });
  it('falls back to English for a language it does not speak', () => {
    expect(translate('fr', 'done')).toBe('Done');
    expect(translate('de-AT', 'done')).toBe('Fertig');
  });
});
