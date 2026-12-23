import { effectivePlan } from "./plans";

const now = new Date("2026-12-23T00:00:00Z");

describe("plan in effect", () => {
  it("an expired trial counts as free", () => {
    expect(effectivePlan({ plan: "gold", is_trial: true, expires_at: "2026-12-22T00:00:00Z" }, now)).toBe("free");
  });
  it("a paid plan keeps working for 3 days after its end date", () => {
    expect(effectivePlan({ plan: "pro", is_trial: false, expires_at: "2026-12-21T00:00:00Z" }, now)).toBe("pro");
  });
  it("a paid plan more than 3 days past its end date counts as free", () => {
    expect(effectivePlan({ plan: "gold", is_trial: false, expires_at: "2026-12-19T00:00:00Z" }, now)).toBe("free");
  });
  it("a plan without an end date stays active", () => {
    expect(effectivePlan({ plan: "premium", is_trial: false, expires_at: null }, now)).toBe("premium");
  });
});
