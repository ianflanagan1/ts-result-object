import { describe, it } from 'vitest';
import { assertEqual } from '@ianflanagan1/ts-ianf-strict-shared-code/testing/assertEqual';
import { BlankProductCode, MalformedProductCode, ProductCode } from './ProductCode.ts';
import { err } from './Result.ts';

describe('ProductCode', () => {
  it('three capital letters a hyphen and four digits are a product code', () => {
    const result = ProductCode.parse('ABC-1234');

    assertEqual(result.ok, true);
    assertEqual(result.ok && result.value.code, 'ABC-1234');
  });

  it('two parses of one code are equal', () => {
    assertEqual(ProductCode.parse('ABC-1234'), ProductCode.parse('ABC-1234'));
  });

  it('empty text is rejected as blank', () => {
    assertEqual(ProductCode.parse(''), err(BlankProductCode.create()));
  });

  it('text of any other shape is rejected with the text', () => {
    for (const text of ['abc-1234', 'AB-1234', 'ABCD-1234', 'ABC1234', 'ABC-123', 'ABC-12345', ' ABC-1234', 'ABC-1234\n']) {
      assertEqual(ProductCode.parse(text), err(MalformedProductCode.fromInput(text)));
    }
  });
});
