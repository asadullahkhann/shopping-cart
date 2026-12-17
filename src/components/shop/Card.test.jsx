import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Card from "./Card";

describe("Card component", () => {
  it("renders title, formatted price, image, and children", () => {
    render(
      <Card title="Desk Lamp" price={45} image="lamp.jpg">
        <button>Buy Now</button>
      </Card>
    );

    // 1. Check heading title
    expect(screen.getByRole("heading", { name: "Desk Lamp" })).toBeInTheDocument();

    // 2. Check that "$" is formatted before the price
    expect(screen.getByText("$45")).toBeInTheDocument();

    // 3. Check the decorative image src
    const img = document.querySelector("img");
    expect(img).toHaveAttribute("src", "lamp.jpg");

    // 4. Check that children render inside the card
    expect(screen.getByRole("button", { name: "Buy Now" })).toBeInTheDocument();
  });
});
