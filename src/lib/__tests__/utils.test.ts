import { describe, it, expect } from "vitest";
import { cn } from "@/lib/utils";

describe("cn utility", () => {
  it("merges conditional and conflicting tailwind classes", () => {
    expect(cn("px-4 py-2", false && "hidden", "px-6")).toBe("py-2 px-6");
  });
});
