import { describe, expect, it } from "vitest";
import { moveId } from "@/lib/learning";

describe("moveId", () => {
  const list = [{ id: "a" }, { id: "b" }, { id: "c" }];

  it("moves one place", () => {
    expect(moveId(list, "b", -1)).toEqual(["b", "a", "c"]);
    expect(moveId(list, "b", 1)).toEqual(["a", "c", "b"]);
  });

  it("stops at both ends", () => {
    expect(moveId(list, "a", -1)).toBeNull();
    expect(moveId(list, "c", 1)).toBeNull();
  });
});
