/**
 * The two helpers of Better Wall Dashboard's that the libraries ported from
 * it (this folder) lean on, as it has them -- so a fix there can be carried
 * over here file by file.
 */

export function runService(entityId: string): [string, string] {
  const domain = entityId.split('.')[0];
  switch (domain) {
    case 'button':
    case 'input_button':
      return [domain, 'press'];
    case 'script':
    case 'scene':
      return [domain, 'turn_on'];
    case 'automation':
      return [domain, 'trigger'];
    case 'switch':
    case 'input_boolean':
    case 'light':
    case 'fan':
      return [domain, 'toggle'];
    default:
      return ['homeassistant', 'turn_on'];
  }
}

export function formatNumber(value: number, language: string, maxFractionDigits = 1, minFractionDigits = 0): string {
  return new Intl.NumberFormat(language, {
    maximumFractionDigits: maxFractionDigits,
    minimumFractionDigits: Math.min(minFractionDigits, maxFractionDigits),
  }).format(value);
}
