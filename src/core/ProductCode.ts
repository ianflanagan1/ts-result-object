import { err, ok, type Result } from './Result.ts';

// Why text isn't a product code: what ProductCode.parse returns in place of one.
export type ProductCodeError = BlankProductCode | MalformedProductCode;

// A product's code: three capital letters, a hyphen and four digits, such as "ABC-1234".
export class ProductCode {
  declare private readonly brand: never;
  public readonly code: string;

  private constructor(code: string) {
    this.code = code;
  }

  // The product code that the text holds, or why it holds none. The text is the code alone, with nothing around it.
  static parse(text: string): Result<ProductCode, ProductCodeError> {
    if (text === '') {
      return err(BlankProductCode.create());
    }

    if (!PRODUCT_CODE.test(text)) {
      return err(MalformedProductCode.fromInput(text));
    }

    return ok(new ProductCode(text));
  }
}

// With no m flag, ^ and $ match only where the text starts and ends, and not beside a newline in it.
const PRODUCT_CODE = /^[A-Z]{3}-[0-9]{4}$/u;

// No text was given.
export class BlankProductCode {
  declare private readonly brand: never;
  public readonly kind = 'blank';

  private constructor() {}

  static create(): BlankProductCode {
    return new BlankProductCode();
  }
}

// The text is not three capital letters, a hyphen and four digits.
export class MalformedProductCode {
  declare private readonly brand: never;
  public readonly kind = 'malformed';
  public readonly input: string;

  private constructor(input: string) {
    this.input = input;
  }

  static fromInput(input: string): MalformedProductCode {
    return new MalformedProductCode(input);
  }
}
