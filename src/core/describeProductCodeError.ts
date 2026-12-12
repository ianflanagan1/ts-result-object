import type { ProductCodeError } from './ProductCode.ts';

// Why text isn't a product code, in words for the person who typed it.
export function describeProductCodeError(error: ProductCodeError): string {
  switch (error.kind) {
    case 'blank':
      return 'none was given';
    case 'malformed':
      return `"${error.input}" is not three capital letters, a hyphen and four digits`;
  }
}
