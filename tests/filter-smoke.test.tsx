import { describe, expect, it } from "vitest";
import { renderToString } from "react-dom/server";
import FilterDemo from "../app/demos/filter/basic";
import DisabledDemo from "../app/demos/filter/disabled";

describe("filter demos render", () => {
  it("basic", () => {
    const html = renderToString(<FilterDemo />);
    expect(html).toContain("Status");
    expect(html).toContain("Points");
    expect(html).toContain("Due date");
    expect(html).toContain("Advanced filter");
  });
  it("disabled filter", () => {
    const html = renderToString(<DisabledDemo />);
    expect(html).toContain("data-disabled");
  });
});
