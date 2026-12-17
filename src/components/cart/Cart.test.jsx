import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider, Outlet } from "react-router";
import { describe, it, expect, vi } from "vitest";
import Cart from "./Cart";

function renderCart(contextValue) {
  const router = createMemoryRouter(
    [
      {
        element: <Outlet context={contextValue} />,
        children: [{ path: "/cart", element: <Cart /> }],
      },
    ],
    { initialEntries: ["/cart"] }
  );

  render(<RouterProvider router={router} />);
}

describe("Cart component", () => {
  it("shows empty cart message when no products have a qty", () => {
    renderCart({
      products: [
        { id: 1, title: "Wireless Mouse", price: 25, image: "mouse.jpg" },
      ],
      setProducts: vi.fn(),
    });

    expect(screen.getByText("Your cart is empty")).toBeInTheDocument();
  });

  it("renders only products that have a truthy qty", () => {
    renderCart({
      products: [
        { id: 1, title: "Wireless Mouse", price: 25, image: "mouse.jpg", qty: 2 },
        { id: 2, title: "Mechanical Keyboard", price: 80, image: "keyboard.jpg" },
      ],
      setProducts: vi.fn(),
    });

    expect(screen.getByText("Wireless Mouse")).toBeInTheDocument();
    expect(screen.queryByText("Mechanical Keyboard")).not.toBeInTheDocument();
    expect(screen.getByLabelText("quantity")).toHaveTextContent("2");
  });

  it("decrements quantity and calls setProducts when minus button is clicked", async () => {
    const user = userEvent.setup();
    const setProductsMock = vi.fn();

    renderCart({
      products: [
        { id: 1, title: "Wireless Mouse", price: 25, image: "mouse.jpg", qty: 2 },
      ],
      setProducts: setProductsMock,
    });

    // Matches the current aria-label on your "—" button
    const minusBtn = screen.getByRole("button", { name: /subtract 1 from the quantity/i });
    await user.click(minusBtn);

    expect(screen.getByLabelText("quantity")).toHaveTextContent("1");
    expect(setProductsMock).toHaveBeenCalledWith([
      { id: 1, title: "Wireless Mouse", price: 25, image: "mouse.jpg", qty: 1 },
    ]);
  });

  it("increments quantity and calls setProducts when plus button is clicked", async () => {
    const user = userEvent.setup();
    const setProductsMock = vi.fn();

    renderCart({
      products: [
        { id: 1, title: "Wireless Mouse", price: 25, image: "mouse.jpg", qty: 2 },
      ],
      setProducts: setProductsMock,
    });

    // Matches the current aria-label on your "＋" button
    const plusBtn = screen.getByRole("button", { name: /add 1 to the quantity/i });
    await user.click(plusBtn);

    expect(screen.getByLabelText("quantity")).toHaveTextContent("3");
    expect(setProductsMock).toHaveBeenCalledWith([
      { id: 1, title: "Wireless Mouse", price: 25, image: "mouse.jpg", qty: 3 },
    ]);
  });
});
