import { describe, it } from 'vitest';
import { assertEqual } from '@ianflanagan1/ts-ianf-strict-shared-code/testing/assertEqual';
import { describeQuantityError } from './describeQuantityError.ts';
import { NotAWholeNumber, NotPositive } from './Quantity.ts';

describe('describeQuantityError', () => {
  it('text that is not a whole number is quoted back', () => {
    assertEqual(describeQuantityError(NotAWholeNumber.fromInput('abc')), '"abc" is not a whole number');
  });

  it('a number not above zero is named', () => {
    assertEqual(describeQuantityError(NotPositive.fromUnits(-5n)), '-5 is not greater than zero');
  });
});
