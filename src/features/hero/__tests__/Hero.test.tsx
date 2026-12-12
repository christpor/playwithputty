import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Hero } from "../Hero";

describe("Hero", () => {
  it("renders the subheading and waitlist CTA", () => {
    render(<Hero onAboutClick={() => {}} />);
    expect(screen.getByText("Join the Waitlist")).toBeTruthy();
    expect(screen.getByText(/vibe coding/)).toBeTruthy();
    expect(screen.getByLabelText("Scroll to about section")).toBeTruthy();
  });

  it("renders each headline letter as its own node", () => {
    const { container } = render(<Hero onAboutClick={() => {}} />);
    const heading = container.querySelector("h1");
    expect(heading?.textContent).toContain("PLAY WITH");
    expect(heading?.textContent).toContain("PUTTY");
  });
});
