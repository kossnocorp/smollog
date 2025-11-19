//#region Types

export interface Smollog {
  (...messages: string[]): void;

  debug(...messages: string[]): void;

  info(...messages: string[]): void;

  warn(...messages: string[]): void;

  error(...messages: string[]): void;

  level: Smollog.Level | null;

  wrap?: Smollog.Wrap | undefined | null;
}

export namespace Smollog {
  export type Level = keyof typeof levels;

  export type Wrap = (
    level: Level,
    ...messages: string[]
  ) => string[] | undefined | void | false;
}

//#endregion

//#region Runtime

export const levels = {
  debug: 0,
  info: 1,
  warn: 2,
  error: 3,
};

export { obj as log };

const info = log.bind(null, "info");
const debug = log.bind(null, "debug");
const warn = log.bind(null, "warn");
const error = log.bind(null, "error");

const obj: Smollog = Object.assign(info, {
  debug,
  info,
  warn,
  error,
  level: "info" as const,
});

function log(level: Smollog.Level, ...messages: string[]): void {
  let wrapped = obj.wrap?.(level, ...messages) ?? messages;
  wrapped &&
    obj.level &&
    levels[level] >= levels[obj.level] &&
    console[level](...wrapped);
}

//#endregion
