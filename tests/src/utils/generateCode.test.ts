import { describe, it, expect } from 'vitest';
import { generateSixDigitCode } from '../../../src/utils/generateCode.util.ts';

describe('generateCode.utils', () => {
  it('genera un código de 6 dígitos', () => {
    const code = generateSixDigitCode();
    
    expect(code).toHaveLength(6);
    expect(Number(code)).toBeGreaterThanOrEqual(100000);
    expect(Number(code)).toBeLessThanOrEqual(999999);
  });
});