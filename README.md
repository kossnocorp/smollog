# Smol Log

Tiny `173B` console.log wrapper that works in Node.js, Deno, Bun, and browsers.

🚧 Work in progress, **follow for updates on [Twitter](https://twitter.com/kossnocorp) or [Bluesky](https://bsky.app/profile/koss.nocorp.me)**

It features dual CJS/ESM support and built-in TypeScript definitions.

## Installation

The package is available on npm:

```sh
npm install smollog
```

## Usage

Use `log` object to log messages at different levels and control the verbosity via `log.level`:

```ts
import { log } from "smollog";

log.level = "info";

// 🚫 Won't print
log.debug("This is a debug message");
// ✅ Will print
log.info("This is an info message");
```

## Changelog

See [the changelog](./CHANGELOG.md).

## License

[MIT © Sasha Koss](https://koss.nocorp.me/mit/)
