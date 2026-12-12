import { describe, it } from 'vitest';
import { assertEqual } from '@ianflanagan1/ts-ianf-strict-shared-code/testing/assertEqual';
import { describeProductCodeError } from './describeProductCodeError.ts';
import { BlankProductCode, MalformedProductCode } from './ProductCode.ts';

describe('describeProductCodeError', () => {
  it('blank text is said to be missing', () => {
    assertEqual(describeProductCodeError(BlankProductCode.create()), 'none was given');
  });

  it('malformed text is quoted back with the shape it should have', () => {
    assertEqual(
      describeProductCodeError(MalformedProductCode.fromInput('abc')),
      '"abc" is not three capital letters, a hyphen and four digits',
    );
  });
});
