import { describeProductCodeError } from '../../core/describeProductCodeError.ts';
import { describeQuantityError } from '../../core/describeQuantityError.ts';
import { ProductCode } from '../../core/ProductCode.ts';
import { Quantity } from '../../core/Quantity.ts';

// The command line: `quantity <text>` or `product-code <text>`. It prints what the text parses to and exits with 0, or
// prints why it parses to nothing and exits with 1. An unknown command prints the usage and exits with 2.
export function runCli(args: ReadonlyArray<string>): void {
  const command = args[0] ?? '';
  const text = args[1] ?? '';

  switch (command) {
    case 'quantity':
      reportQuantity(text);
      return;
    case 'product-code':
      reportProductCode(text);
      return;
    default:
      process.stderr.write('Usage: ts-result-object quantity|product-code <text>\n');
      process.exitCode = 2;
  }
}

function reportQuantity(text: string): void {
  const result = Quantity.parse(text);
  if (!result.ok) {
    fail(`Invalid quantity: ${describeQuantityError(result.error)}`);
    return;
  }
  process.stdout.write(`Quantity: ${result.value.units.toString()}\n`);
}

function reportProductCode(text: string): void {
  const result = ProductCode.parse(text);
  if (!result.ok) {
    fail(`Invalid product code: ${describeProductCodeError(result.error)}`);
    return;
  }
  process.stdout.write(`Product code: ${result.value.code}\n`);
}

function fail(message: string): void {
  process.stderr.write(`${message}\n`);
  process.exitCode = 1;
}
