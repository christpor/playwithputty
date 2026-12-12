import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { Navbar } from "../Navbar";

describe("Navbar", () => {
  it("shows the wordmark and waitlist link", () => {
    render(<Navbar />);
    expect(screen.getByText("Play with Putty")).toBeTruthy();
    expect(screen.getByText("Join the Waitlist")).toBeTruthy();
    expect(screen.getByText("Experiment")).toBeTruthy();
  });

  it("links the waitlist to the Google Form", () => {
    render(<Navbar />);
    const link = screen.getByText("Join the Waitlist").closest("a");
    expect(link?.getAttribute("href")).toContain("forms.gle");
  });
});
