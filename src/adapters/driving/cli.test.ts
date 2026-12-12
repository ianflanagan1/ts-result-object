import { spawnSync } from 'node:child_process';
import { describe, it } from 'vitest';
import { assertEqual } from '@ianflanagan1/ts-ianf-strict-shared-code/testing/assertEqual';

type Run = { readonly status: number | null; readonly stdout: string; readonly stderr: string };

// Runs the program as a person would, with these arguments.
function run(args: ReadonlyArray<string>): Run {
  const { status, stdout, stderr } = spawnSync(process.execPath, ['src/main.ts', ...args], { encoding: 'utf8' });
  return { status, stdout, stderr };
}

describe('cli', () => {
  it('a valid quantity is printed and the program succeeds', () => {
    assertEqual(run(['quantity', '12']), { status: 0, stdout: 'Quantity: 12\n', stderr: '' });
  });

  it('an invalid quantity is explained and the program fails', () => {
    assertEqual(run(['quantity', '0']), {
      status: 1,
      stdout: '',
      stderr: 'Invalid quantity: 0 is not greater than zero\n',
    });
  });

  it('a valid product code is printed and the program succeeds', () => {
    assertEqual(run(['product-code', 'ABC-1234']), { status: 0, stdout: 'Product code: ABC-1234\n', stderr: '' });
  });

  it('a missing product code is explained and the program fails', () => {
    assertEqual(run(['product-code']), { status: 1, stdout: '', stderr: 'Invalid product code: none was given\n' });
  });

  it('an unknown command prints the usage and the program fails', () => {
    assertEqual(run(['price', '3']), {
      status: 2,
      stdout: '',
      stderr: 'Usage: ts-result-object quantity|product-code <text>\n',
    });
  });
});
