import { runCli } from './adapters/driving/cli.ts';

// The top-level handler: it runs the program and turns any error into a message and a non-zero exit code.
function main(): void {
  try {
    runCli(process.argv.slice(2));
  } catch (error: unknown) {
    console.error(error);
    process.exitCode = 1;
  }
}

main();
