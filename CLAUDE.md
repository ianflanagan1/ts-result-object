# ts-result-object

Trying out a Result object under the strictest TypeScript checks

## Tasks

Every task is in `Taskfile.yml`; run it through devbox, which pins the tools: `devbox run -- task setup` installs dependencies; `devbox run -- task check` checks formatting and runs every type check, linter and test, failing on any problem; `devbox run -- task format` fixes formatting; `devbox run -- task lint-file -- <files>` formats and lints just those files.

Lint, compiler, format and dependency rules come from `@ianflanagan1/ts-ianf-strict-baseline`, and so do the commands `check`, `format` and `lint-file` run, through the baseline's Taskfile included as `baseline`. `check` runs `ts-ianf-strict-baseline verify`, which fails if the project weakens any of them: change them there, not here. Project-specific rules go after `baseline(...)` in `eslint.config.js` and in `.dependency-cruiser.js`, which extends the baseline's; project-specific steps go around `task: baseline:check` in `Taskfile.yml`.

The project came from `ts-ianf-strict-template`; `copier update --trust` brings in later changes to it.

## Layout

- `src/core/`: decisions as pure functions over plain values; dependency-cruiser keeps it free of I/O
- `src/adapters/driving/cli.ts`: the command line, `quantity <text>` and `product-code <text>`; `devbox run -- task parse-quantity -- <text>` and `parse-product-code` run them
- `src/main.ts`: the top-level handler

## Decisions made

- The port of `~/projects/php/php-result-object`, not of `result-object-original`. A function that can fail returns `Result<T, E>` from `core/Result.ts`, the template's union of `{ ok: true, value }` and `{ ok: false, error }`, with no methods: no `value()` or `error()` that throws when called on the wrong variant, and no `map`. A caller narrows with `if (!result.ok)`, which keeps both type arguments, so the PHP project's `Results::isSuccess` has no counterpart, and then switches on the error's `kind`. Dropping a returned Result is reported by the baseline's `no-unused-result`, in place of PHP's `#[\NoDiscard]`.
- Each value's failures are a sealed union declared in its own module (`QuantityError` in `core/Quantity.ts`), each variant a core class with a literal `kind`, since they carry different data. Words for a failure come from decision functions (`describeQuantityError`) that switch on `kind` with no `default`, so a new variant fails `switch-exhaustiveness-check` there.
- `Quantity.units` is a `bigint`, so a quantity keeps every digit; a `number` would round one above 2^53 without a failure to say so.
- Tests compare values with `assertEqual` from `@ianflanagan1/ts-ianf-strict-shared-code`, never with `toEqual`, `toStrictEqual` or `toBe` on objects. ts-ianf-strict-shared-code isn't published, so it is installed from `local/ts-shared-code-2026-11-14.tgz`, packed from its working tree.

## Open questions

- `devbox run -- task check` fails on `BlankProductCode`'s empty private constructor, which `@typescript-eslint/no-empty-function` reports. A variant with no data still needs a private constructor so that only its factory method builds it. The rule's `allow: ['private-constructors']` would pass it; only Ian can loosen it, in the baseline.
- `@ianflanagan1/ts-ianf-strict-baseline` is installed from `local/ts-baseline-worktree-2026-11-12.tgz`, the build ts-ianf-strict-shared-code uses, since the template's `^0.2.0` isn't published yet. Once it is, set the dependency to `^0.2.0` and reinstall. Repack `local/ts-shared-code-*.tgz` when ts-ianf-strict-shared-code changes, until it is published.
