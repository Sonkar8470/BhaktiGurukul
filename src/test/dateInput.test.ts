import { describe, expect, it } from "vitest";
import { fromDateInput, toDateInput } from "@/lib/dateInput";

describe("dateInput", () => {
  it("keeps the same moment after editing and saving", () => {
    const iso = "2027-08-25T04:30:00.000Z";
    expect(fromDateInput(toDateInput(iso))).toBe(iso);
  });

  it("shows an empty box when there is no date", () => {
    expect(toDateInput(null)).toBe("");
  });
});
