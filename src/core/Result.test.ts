import { describe, it } from 'vitest';
import { assertEqual } from '@ianflanagan1/ts-ianf-strict-shared-code/testing/assertEqual';
import { err, ok, type Result } from './Result.ts';

describe('Result', () => {
  it('carries a value on success', () => {
    const result: Result<number, string> = ok(1);
    assertEqual(result, { ok: true, value: 1 });
  });

  it('carries an error on failure', () => {
    const result: Result<number, string> = err('bad');
    assertEqual(result, { ok: false, error: 'bad' });
  });
});
