import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, it, expect } from "vitest";
import Header from "./Header";

describe("Header", () => {
  it("shows the website title and the cart count", () => {
    // 1. Render the component with a fake cartLength of 3
    render(
      <MemoryRouter>
        <Header cartLength={3} />
      </MemoryRouter>
    );

    // 2. Check if "Flying Cart" is on the screen
    expect(screen.getByText("Flying Cart")).toBeInTheDocument();

    // 3. Check if the number 3 (from Navbar) is on the screen
    expect(screen.getByText(/3/)).toBeInTheDocument();
  });
});
