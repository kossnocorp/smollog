# Smol Log

Tiny `198B` console.log wrapper that works in Node.js, Deno, Bun, and browsers.

Despite its size, it is feature-packed and allows

- Control verbosity level.
- Specify custom logs formatter.
- Forward logs to 3rd-party tools, i.e., telemetry systems.
- Manual cancellation of logs.

It features dual CJS/ESM support and built-in TypeScript definitions.

## Installation

The package is available on npm:

```sh
npm install smollog
```

## Usage

Use the `log` object to log entries at different levels and control the verbosity via `log.level`:

```ts
import { log } from "smollog";

log.level = "info";

// 🚫 Won't print
log.debug("This is a debug message");
// ✅ Will print
log.info("This is an info message");
// ✅ Alias to log.info
log("This is an info message too");
```

Available log levels are `log.debug`, `log.info`, `log.warn`, and `log.error` and correspond to the built-in `console.debug`, `console.info`, `console.warn`, and `console.error`.

### Adjusting Verbosity Level

`log.level` controls the minimum severity that will be printed. Set it to the most verbose level you want to see, and higher-severity logs will still pass through.

```ts
log.level = "warn";

// 🚫 Won't print
log.debug("This is a debug message");
// 🚫 Won't print
log.info("This is an info message");
// ✅ Will print
log.warn("This is a warning message");
// ✅ Will print
log.error("This is an error message");
```

#### Silencing Logs

Assign `log.level = null` to silence all levels.

```ts
log.level = null;

// 🚫 Won't print
log.error("Even this stays quiet now");
```

### Processing Logs

#### Formatting Logs

Customize the emitted entries by overriding `log.wrap`. The wrap function receives the level and original entries and must return the array that will be forwarded to the console method.

```ts
log.wrap = (level, ...entries) => [`[${new Date().toISOString()}]`, ...entries];

log.warn("Disk space is low");
// -> [2025-11-19T04:08:12.076Z] Disk space is low
```

`log.wrap` is `undefined` by default, which results in entries being forwarded as-is.

#### Forwarding to 3rd-Party Tools

You can also use `log.wrap` to forward log entries to your telemetry system:

```ts
log.wrap = (level, ...entries) => {
  telemetry.record({ entries, level });
};
```

Returning `void` or `undefined` makes `log` use the original entries for logging. You can also combine formatting and forwarding.

```ts
log.wrap = (level, ...entries) => {
  telemetry.record({ entries, level });
  return [`[${String(level).toUpperCase()}]`, ...entries];
};

log.warn("Disk space is low");
// -> [2025-11-19T04:08:12.076Z] Disk space is low
```

#### Manual Cancellation of Logs

You can prevent logging altogether by returning `false` from `log.wrap`:

```ts
log.wrap = (level, ...entries) => {
  if (level === "info") return false; // Cancel info logs // Proceed with normal logging for other levels
};

log.level = "info";

// 🚫 Won't print (per log.level)
log.debug("This is a debug message");
// 🚫 Won't print (per log.wrap)
log.info("This is an info message");
// ✅ Will print
log.warn("This is a warning message");
```

## Changelog

See [the changelog](./CHANGELOG.md).

## License

[MIT © Sasha Koss](https://koss.nocorp.me/mit/)
