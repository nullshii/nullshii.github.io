import { describe, expect, it } from 'vitest';
import { formatPeriod } from './format';

describe('formatPeriod', () => {
  it('collapses a single-year role', () => {
    expect(formatPeriod(2025, 2025, 'present')).toBe('2025');
  });

  it('shows a closed range', () => {
    expect(formatPeriod(2019, 2024, 'present')).toBe('2019 – 2024');
  });

  it('shows an ongoing range with the localized label', () => {
    expect(formatPeriod(2023, null, 'indiyədək')).toBe('2023 – indiyədək');
  });
});
