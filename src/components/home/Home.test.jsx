import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Home from "./Home";

describe("Home component", () => {
  it("renders all shopping category labels", () => {
    render(<Home />);

    const categories = [
      "Shop all beauty & care",
      "Tech Must-Haves",
      "Kitchen needs",
      "Shop fashion",
      "K-Beauty",
      "Discover books you can't put down",
      "Shop toys for kids",
      "Curated Home Essentials",
    ];

    categories.forEach((category) => {
      expect(screen.getByText(category)).toBeInTheDocument();
    });
  });

  it("renders all 8 decorative category images", () => {
    render(<Home />);

    // Images with alt="" have a "presentation" role, not "img",
    // so querySelectorAll is the cleanest way to count them here.
    const images = document.querySelectorAll("img");
    expect(images).toHaveLength(8);
  });
});
