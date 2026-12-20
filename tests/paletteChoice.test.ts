import { describe, expect, it } from "vitest";
import { STORAGE_KEY, restoreScript } from "../app/_palette/choice";
import { colors } from "../app/_palette/palette";

/** Runs the restore script against stand-ins for the browser, starting from the server's HTML. */
function coldLoad(stored: () => string | null) {
  const attributes: Record<string, string> = { "data-palette": "blue-limestone" };
  const meta: Record<string, string> = { content: colors.slate };
  const node = (values: Record<string, string>) => ({
    setAttribute: (name: string, value: string) => { values[name] = value; },
  });
  new Function("localStorage", "document", restoreScript())(
    { getItem: (key: string) => (key === STORAGE_KEY ? stored() : null) },
    { documentElement: node(attributes), querySelectorAll: () => [node(meta)] },
  );
  return { palette: attributes["data-palette"], themeColor: meta.content };
}

describe("saved palette choice (A18)", () => {
  it("restores Slate & Chalk and its theme color", () => {
    expect(coldLoad(() => "slate-chalk")).toEqual({ palette: "slate-chalk", themeColor: colors.blue });
  });

  it.each([
    ["missing", () => null],
    ["unknown", () => "neon"],
    ["an inherited property name", () => "constructor"],
    ["unreadable", () => { throw new Error("SecurityError"); }],
  ])("opens Blue & Limestone when the choice is %s", (_, stored) => {
    expect(coldLoad(stored)).toEqual({ palette: "blue-limestone", themeColor: colors.slate });
  });

});
