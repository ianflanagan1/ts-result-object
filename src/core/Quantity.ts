import { err, ok, type Result } from './Result.ts';

// Why text isn't a quantity: what Quantity.parse returns in place of one.
export type QuantityError = NotAWholeNumber | NotPositive;

// A number of units to order: a whole number above zero. Units are a bigint, so a quantity keeps every digit it was typed
// with, however many.
export class Quantity {
  declare private readonly brand: never;
  public readonly units: bigint;

  private constructor(units: bigint) {
    this.units = units;
  }

  // The quantity that the text holds, or why it holds none. The text is the number alone, in ASCII digits with an
  // optional minus sign, and nothing around it.
  static parse(text: string): Result<Quantity, QuantityError> {
    if (!WHOLE_NUMBER.test(text)) {
      return err(NotAWholeNumber.fromInput(text));
    }

    const units = BigInt(text);
    if (units <= 0n) {
      return err(NotPositive.fromUnits(units));
    }

    return ok(new Quantity(units));
  }
}

// With no m flag, ^ and $ match only where the text starts and ends, and not beside a newline in it.
const WHOLE_NUMBER = /^-?[0-9]+$/u;

// The text is not a whole number.
export class NotAWholeNumber {
  declare private readonly brand: never;
  public readonly kind = 'not-a-whole-number';
  public readonly input: string;

  private constructor(input: string) {
    this.input = input;
  }

  static fromInput(input: string): NotAWholeNumber {
    return new NotAWholeNumber(input);
  }
}

// The text is a whole number, but not above zero.
export class NotPositive {
  declare private readonly brand: never;
  public readonly kind = 'not-positive';
  public readonly units: bigint;

  private constructor(units: bigint) {
    this.units = units;
  }

  static fromUnits(units: bigint): NotPositive {
    return new NotPositive(units);
  }
}
