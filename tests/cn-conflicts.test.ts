import { describe, expect, it } from "vitest";
import { cn } from "../app/ui/utils/cn";

describe("标签声捆绑类的冲突合并", () => {
  it("font-label 被字族或字重覆盖时整包摘除", () => {
    expect(cn("font-label", "font-sans")).toBe("font-sans");
    expect(cn("font-label", "font-bold")).toBe("font-bold");
  });

  it("case-label 被大小写覆盖时整包摘除", () => {
    expect(cn("case-label", "uppercase")).toBe("uppercase");
    expect(cn("case-label", "normal-case")).toBe("normal-case");
  });

  it("tracking-label 并入核心字距组，同轴互斥、跨轴自由组合", () => {
    expect(cn("tracking-label", "tracking-widest")).toBe("tracking-widest");
    expect(cn("tracking-label", "text-sm")).toBe("tracking-label text-sm");
  });

  it("标签声三件套被单轴细粒度替换", () => {
    expect(cn("font-label tracking-label case-label", "font-sans")).toBe(
      "tracking-label case-label font-sans",
    );
    expect(
      cn("text-label leading-label font-label tracking-label case-label", "text-xs font-sans"),
    ).toBe("tracking-label case-label text-xs font-sans");
  });

  it("非标签轴不误伤标签声类", () => {
    expect(cn("font-label tracking-label case-label", "text-foreground")).toBe(
      "font-label tracking-label case-label text-foreground",
    );
    expect(cn("font-label tracking-label case-label", "text-nowrap")).toBe(
      "font-label tracking-label case-label text-nowrap",
    );
  });
});
