import { describe, it } from 'vitest';
import { assertEqual } from '@ianflanagan1/ts-ianf-strict-shared-code/testing/assertEqual';
import { NotAWholeNumber, NotPositive, Quantity } from './Quantity.ts';
import { err } from './Result.ts';

// The quantity the text holds. It fails the test when the text holds none.
function parsed(text: string): Quantity {
  const result = Quantity.parse(text);
  if (!result.ok) {
    throw new Error(`Expected a quantity, and got the failure ${result.error.kind}.`);
  }
  return result.value;
}

describe('Quantity', () => {
  it('a whole number above zero is a quantity of that many units', () => {
    assertEqual(parsed('1').units, 1n);
    assertEqual(parsed('12').units, 12n);
  });

  it('leading zeros are ignored', () => {
    assertEqual(parsed('007').units, 7n);
  });

  it('a quantity keeps every digit of a number too large for a float', () => {
    assertEqual(parsed('123456789012345678901234567890').units, 123456789012345678901234567890n);
  });

  it('two spellings of one number parse to equal quantities', () => {
    assertEqual(parsed('7'), parsed('007'));
  });

  it('text that is not a whole number is rejected with the text', () => {
    for (const text of ['', 'abc', '1.5', '1e3', '+3', '-', ' 12', '12 ', '12\n', '١٢']) {
      assertEqual(Quantity.parse(text), err(NotAWholeNumber.fromInput(text)));
    }
  });

  it('a whole number of zero or below is rejected with its value', () => {
    assertEqual(Quantity.parse('0'), err(NotPositive.fromUnits(0n)));
    assertEqual(Quantity.parse('-0'), err(NotPositive.fromUnits(0n)));
    assertEqual(Quantity.parse('-5'), err(NotPositive.fromUnits(-5n)));
  });
});
