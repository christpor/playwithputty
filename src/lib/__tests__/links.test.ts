import { describe, expect, it } from "vitest";
import { httpsUrlSchema, LINKS } from "../links";

describe("links schema", () => {
  it("accepts the shipped links", () => {
    expect(LINKS.waitlist).toContain("forms.gle");
    expect(LINKS.privacy).toContain("policies.google.com");
    expect(LINKS.terms).toContain("policies.google.com");
  });

  it("rejects non-https urls", () => {
    expect(httpsUrlSchema.safeParse("http://example.com").success).toBe(false);
    expect(httpsUrlSchema.safeParse("not a url").success).toBe(false);
  });

  it("accepts a valid https url", () => {
    expect(httpsUrlSchema.safeParse("https://example.com/path").success).toBe(true);
  });
});
