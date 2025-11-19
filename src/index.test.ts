import { afterEach, describe, expect, it, vi } from "vitest";
import { log } from "./index.ts";

const originalLevel = log.level;
const originalFmt = log.wrap;

afterEach(() => {
  vi.restoreAllMocks();
  log.level = originalLevel;
  log.wrap = originalFmt;
});

describe("log", () => {
  it("calls console.info with passed messages", () => {
    const infoSpy = vi.spyOn(console, "info").mockImplementation(() => {});

    log("hello", "world");

    expect(infoSpy).toHaveBeenCalledWith("hello", "world");
  });

  it("allows to pass any values as messages", () => {
    const infoSpy = vi.spyOn(console, "info").mockImplementation(() => {});

    log("string", 42, true, null, undefined, { key: "value" }, [1, 2, 3]);

    expect(infoSpy).toHaveBeenCalledWith(
      "string",
      42,
      true,
      null,
      undefined,
      { key: "value" },
      [1, 2, 3]
    );
  });
});

describe("log.debug", () => {
  it("calls console.debug with passed messages", () => {
    const debugSpy = vi.spyOn(console, "debug").mockImplementation(() => {});

    log.level = "debug";

    log.debug("hello", "world");

    expect(debugSpy).toHaveBeenCalledWith("hello", "world");
  });

  it("allows to pass any values as messages", () => {
    const debugSpy = vi.spyOn(console, "debug").mockImplementation(() => {});

    log.level = "debug";

    log.debug("string", 42, true, null, undefined, { key: "value" }, [1, 2, 3]);

    expect(debugSpy).toHaveBeenCalledWith(
      "string",
      42,
      true,
      null,
      undefined,
      { key: "value" },
      [1, 2, 3]
    );
  });
});

describe("log.info", () => {
  it("calls console.info with passed messages", () => {
    const infoSpy = vi.spyOn(console, "info").mockImplementation(() => {});

    log.info("hello", "world");

    expect(infoSpy).toHaveBeenCalledWith("hello", "world");
  });

  it("allows to pass any values as messages", () => {
    const infoSpy = vi.spyOn(console, "info").mockImplementation(() => {});

    log.info("string", 42, true, null, undefined, { key: "value" }, [1, 2, 3]);

    expect(infoSpy).toHaveBeenCalledWith(
      "string",
      42,
      true,
      null,
      undefined,
      { key: "value" },
      [1, 2, 3]
    );
  });
});

describe("log.warn", () => {
  it("calls console.warn with passed messages", () => {
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

    log.warn("hello", "world");

    expect(warnSpy).toHaveBeenCalledWith("hello", "world");
  });

  it("allows to pass any values as messages", () => {
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

    log.level = "warn";

    log.warn("string", 42, true, null, undefined, { key: "value" }, [1, 2, 3]);

    expect(warnSpy).toHaveBeenCalledWith(
      "string",
      42,
      true,
      null,
      undefined,
      { key: "value" },
      [1, 2, 3]
    );
  });
});

describe("log.error", () => {
  it("calls console.error with passed messages", () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    log.error("hello", "world");

    expect(errorSpy).toHaveBeenCalledWith("hello", "world");
  });

  it("allows to pass any values as messages", () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    log.level = "error";

    log.error("string", 42, true, null, undefined, { key: "value" }, [1, 2, 3]);

    expect(errorSpy).toHaveBeenCalledWith(
      "string",
      42,
      true,
      null,
      undefined,
      { key: "value" },
      [1, 2, 3]
    );
  });
});

describe("log.level", () => {
  it("allows to set level to error", () => {
    const debugSpy = vi.spyOn(console, "debug").mockImplementation(() => {});
    const infoSpy = vi.spyOn(console, "info").mockImplementation(() => {});
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    log.level = "error";

    log.debug("nope");
    log.info("nope");
    log.warn("nope");
    log.error("yup");

    expect(debugSpy).not.toHaveBeenCalled();
    expect(infoSpy).not.toHaveBeenCalled();
    expect(warnSpy).not.toHaveBeenCalled();
    expect(errorSpy).toHaveBeenCalledWith("yup");
  });

  it("allows to set level to warn", () => {
    const debugSpy = vi.spyOn(console, "debug").mockImplementation(() => {});
    const infoSpy = vi.spyOn(console, "info").mockImplementation(() => {});
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    log.level = "warn";

    log.debug("nope");
    log.info("nope");
    log.warn("yup");
    log.error("yup");

    expect(debugSpy).not.toHaveBeenCalled();
    expect(infoSpy).not.toHaveBeenCalled();
    expect(warnSpy).toHaveBeenCalledWith("yup");
    expect(errorSpy).toHaveBeenCalledWith("yup");
  });

  it("allows to set level to info", () => {
    const debugSpy = vi.spyOn(console, "debug").mockImplementation(() => {});
    const infoSpy = vi.spyOn(console, "info").mockImplementation(() => {});
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    log.level = "info";

    log.debug("nope");
    log.info("yup");
    log.warn("yup");
    log.error("yup");

    expect(debugSpy).not.toHaveBeenCalled();
    expect(infoSpy).toHaveBeenCalledWith("yup");
    expect(warnSpy).toHaveBeenCalledWith("yup");
    expect(errorSpy).toHaveBeenCalledWith("yup");
  });

  it("allows to set level to debug", () => {
    const debugSpy = vi.spyOn(console, "debug").mockImplementation(() => {});
    const infoSpy = vi.spyOn(console, "info").mockImplementation(() => {});
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    log.level = "debug";

    log.debug("yup");
    log.info("yup");
    log.warn("yup");
    log.error("yup");

    expect(debugSpy).toHaveBeenCalledWith("yup");
    expect(infoSpy).toHaveBeenCalledWith("yup");
    expect(warnSpy).toHaveBeenCalledWith("yup");
    expect(errorSpy).toHaveBeenCalledWith("yup");
  });

  it("allows to silence all logs by setting it to null", () => {
    const debugSpy = vi.spyOn(console, "debug").mockImplementation(() => {});
    const infoSpy = vi.spyOn(console, "info").mockImplementation(() => {});
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    log.level = null;

    log.debug("nope");
    log.info("nope");
    log.warn("nope");
    log.error("nope");

    expect(debugSpy).not.toHaveBeenCalled();
    expect(infoSpy).not.toHaveBeenCalled();
    expect(warnSpy).not.toHaveBeenCalled();
    expect(errorSpy).not.toHaveBeenCalled();
  });
});

describe("log.wrap", () => {
  it("is undefined by default", () => {
    expect(log.wrap).toBeUndefined();
  });

  it("allows to format messages", () => {
    const infoSpy = vi.spyOn(console, "info").mockImplementation(() => {});

    log.wrap = (level, ...messages) => [
      `[${level.toUpperCase()}]`,
      ...messages.map((message) => String(message).toUpperCase()),
    ];

    log("formatted", "message");

    expect(infoSpy).toHaveBeenCalledWith("[INFO]", "FORMATTED", "MESSAGE");
  });

  it("always called despite log level allowing to forward messages", () => {
    const infoSpy = vi.spyOn(console, "info").mockImplementation(() => {});
    const externalSpy = vi.fn();

    log.level = null;

    log.wrap = (level, ...messages) => {
      externalSpy(level, ...messages);
      return messages;
    };

    log("foo", "bar");

    expect(infoSpy).not.toBeCalled();
    expect(externalSpy).toBeCalledWith("info", "foo", "bar");
  });

  it("allows to return nothing to use original messages", () => {
    const infoSpy = vi.spyOn(console, "info").mockImplementation(() => {});
    const externalSpy = vi.fn();

    log.wrap = externalSpy;

    log("foo", "bar");

    expect(infoSpy).toBeCalledWith("foo", "bar");
    expect(externalSpy).toBeCalledWith("info", "foo", "bar");
  });

  it("is allows to return false to prevent logging", () => {
    const debugSpy = vi.spyOn(console, "debug").mockImplementation(() => {});
    const infoSpy = vi.spyOn(console, "info").mockImplementation(() => {});
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});

    log.level = "info";

    log.wrap = (level, ...messages) => (level === "info" ? false : undefined);

    log.debug("foo", "bar");
    log("foo", "bar");
    log.info("foo", "bar");
    log.warn("foo", "bar");

    expect(debugSpy).not.toBeCalled();
    expect(infoSpy).not.toBeCalled();
    expect(warnSpy).toBeCalledWith("foo", "bar");
  });
});
