import { canEditContent } from "./team-roles";

describe("team roles", () => {
  it("editors and administrators can change the shared calendar; readers cannot", () => {
    expect(canEditContent("admin")).toBe(true);
    expect(canEditContent("editor")).toBe(true);
    expect(canEditContent("viewer")).toBe(false);
  });
});
