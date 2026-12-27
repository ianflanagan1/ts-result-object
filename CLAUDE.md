# ts-result-object

Trying out a Result object under the strictest TypeScript checks

## Checks

Every linter, analyzer and unit test runs from the git pre-commit hook, `.githooks/pre-commit`, which `task setup` turns on. It runs `task pre-commit`, the fast local gate, which adds what the fixers changed to the commit. That task refuses to run while the working tree has unstaged changes or untracked files, so commit with `git add -A && git commit -m "…"`, and stage everything before running it by hand. No Claude Code hook checks this project.

Run each as `devbox run -- task <name>`:

| Task                      | Runs                                                                                                                                                     |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `fix`                     | Every fixer, fixes applied: `pnpm install`, ESLint's fixes, Prettier. Fails only when a tool errors, never on a finding it can't fix                     |
| `fix:check`               | The lockfile check and `prettier --check`; fails if a fixer would change a file                                                                          |
| `lint`                    | The project's own rules: the pinned Node, pnpm and tools, no comment that turns a check off, the preset's settings only, and `coupled`                   |
| `analyze`                 | tsc, ESLint, dependency-cruiser, knip and `pnpm audit`                                                                                                   |
| `test:unit`               | vitest, every test but those in `*.integration.test.ts`                                                                                                  |
| `test:all` (alias `test`) | vitest, every test, the integration tests too                                                                                                            |
| `pre-commit`              | Refuses unless everything is staged, then `fix`, `lint`, `analyze`, `test:unit`, in that order, then `git add -A`; the hook and `task agent:land` run it |
| `check`                   | `fix:check`, `lint`, `analyze`, `test:all`; for CI, and changes nothing                                                                                  |

## Tools

The tools, tasks and settings come from ts-preset-ianf-strict-2 (`~/projects/typescript/presets/ts-preset-ianf-strict-2`): `devbox.json` includes its `plugin.json`, each task in `Taskfile.yml` runs the preset's task of the same name from its `Taskfile.project.yml`, and `tsconfig.json`, `eslint.config.js` and `.prettierrc.json` are the preset's stubs, which `lint` holds them to. Each tool in `devDependencies` is at the exact version the preset names. Change a check, a setting or a tool's version there, not here.

The preset and ts-ianf-strict-shared-code aren't on npm yet, so `package.json` names each by absolute path with `link:`, and a change to either takes effect here at once. Once each is published, set its dependency to a version range and reinstall.

## Layout

- `src/core/`: decisions as pure functions over plain values
- `src/adapters/driving/cli.ts`: the command line, `quantity <text>` and `product-code <text>`; `devbox run -- task parse-quantity -- <text>` and `parse-product-code` run them
- `src/main.ts`: the top-level handler

## Decisions made

- The port of `~/projects/php/php-result-object`. A function that can fail returns `Result<T, E>` from `core/Result.ts`, the template's union of `{ ok: true, value }` and `{ ok: false, error }`, with no methods: no `value()` or `error()` that throws when called on the wrong variant, and no `map`. A caller narrows with `if (!result.ok)`, which keeps both type arguments, as the PHP project's `instanceof Success` does on a `Success<T>|Failure<E>`, and then switches on the error's `kind`. Dropping a returned Result is reported by the preset's `no-unused-result`, in place of PHP's `#[\NoDiscard]`.
- Each value's failures are a sealed union declared in its own module (`QuantityError` in `core/Quantity.ts`), each variant a core class with a literal `kind`, since they carry different data. Words for a failure come from decision functions (`describeQuantityError`) that switch on `kind` with no `default`, so a new variant fails `switch-exhaustiveness-check` there.
- `Quantity.units` is a `bigint`, so a quantity keeps every digit; a `number` would round one above 2^53 without a failure to say so.
- Tests compare values with `assertEqual` from `@ianflanagan1/ts-ianf-strict-shared-code`, never with `toEqual`, `toStrictEqual` or `toBe` on objects.

Parallel agent sessions each work in a slot of the agent worktree pool (`task agent:start`; see `~/projects/go/agent-worktrees/README.md`), configured by `.config/agent-worktrees.toml`. A slot is at `~/agent-worktrees/typescript/ts-result-object/slot-NN`, so a path to anything outside the repository must not be relative: `devbox.json` includes the preset through `$HOME`, and `package.json` links the preset and ts-ianf-strict-shared-code by absolute path, so every slot uses their main checkouts.

@~/projects/go/agent-worktrees/AGENT.md

## Depends on repositories being phased out

`@ianflanagan1/ts-ianf-strict-shared-code` is linked from `~/projects/typescript/ts-ianf-strict-shared-code`, shared code for projects on ts-ianf-strict-baseline, which the preset replaces. That repository was never committed, and goes once its ideas are taken: before then, replace this project's use of it, such as `assertEqual`, with code of its own or a package on the preset, and drop the link.

The project was made from ts-ianf-strict-template (`.copier-answers.yml`), which is being phased out too: `copier update` stops working once it goes.
