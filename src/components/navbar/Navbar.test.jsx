import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { describe, it, expect } from "vitest";
import Navbar from "./Navbar";

describe("Navbar component", () => {
  it("renders navigation links with the correct paths", () => {
    render(
      <MemoryRouter>
        <Navbar cartLength={0} />
      </MemoryRouter>
    );

    const homeLink = screen.getByRole("link", { name: /home/i });
    const shopLink = screen.getByRole("link", { name: /shop/i });
    const cartLink = screen.getByRole("link", { name: /cart/i });

    expect(homeLink).toHaveAttribute("href", "/home");
    expect(shopLink).toHaveAttribute("href", "/shop");
    expect(cartLink).toHaveAttribute("href", "/cart");
  });

  it("displays the current cartLength count", () => {
    render(
      <MemoryRouter>
        <Navbar cartLength={4} />
      </MemoryRouter>
    );

    expect(screen.getByText("4")).toBeInTheDocument();
  });
});
