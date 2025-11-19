import { describe, it } from "vitest";
import { log } from "./index.ts";

describe(log, () => {
  it.todo("calls console.log with passed messages");

  describe(log.debug, () => {
    it.todo("calls console.debug with passed messages");
  });

  describe(log.info, () => {
    it.todo("calls console.info with passed messages");
  });

  describe(log.warn, () => {
    it.todo("calls console.warn with passed messages");
  });

  describe(log.error, () => {
    it.todo("calls console.error with passed messages");
  });

  describe("log.level", () => {
    it.todo("controls the logging level");

    it.todo("allows to silence all logs by setting it to null");
  });

  describe(log.fmt, () => {
    it.todo("allows to set formatting function for log messages");
  });
});
