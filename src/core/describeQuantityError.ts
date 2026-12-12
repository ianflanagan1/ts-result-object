import type { QuantityError } from './Quantity.ts';

// Why text isn't a quantity, in words for the person who typed it.
export function describeQuantityError(error: QuantityError): string {
  switch (error.kind) {
    case 'not-a-whole-number':
      return `"${error.input}" is not a whole number`;
    case 'not-positive':
      return `${error.units.toString()} is not greater than zero`;
  }
}
