import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider, Outlet } from "react-router";
import { describe, it, expect, vi } from "vitest";
import Shop from "./Shop";

function renderShop(contextValue) {
  const router = createMemoryRouter(
    [
      {
        element: <Outlet context={contextValue} />,
        children: [{ path: "/shop", element: <Shop /> }],
      },
    ],
    { initialEntries: ["/shop"] }
  );

  render(<RouterProvider router={router} />);
}

describe("Shop component", () => {
  const mockProducts = [
    { id: 1, title: "Wireless Mouse", price: 25, image: "mouse.jpg" },
    { id: 2, title: "Mechanical Keyboard", price: 80, image: "keyboard.jpg" },
  ];

  it("shows Loading... while fetching products", () => {
    renderShop({
      products: [],
      setProducts: vi.fn(),
      loading: true,
      error: null,
    });

    expect(screen.getByText("Loading...")).toBeInTheDocument();
  });

  it("shows the error message if fetching fails", () => {
    renderShop({
      products: [],
      setProducts: vi.fn(),
      loading: false,
      error: new Error("Network error"),
    });

    expect(screen.getByText("Network error")).toBeInTheDocument();
  });

  it("renders all product titles when loaded", () => {
    renderShop({
      products: mockProducts,
      setProducts: vi.fn(),
      loading: false,
      error: null,
    });

    expect(screen.getByText("Wireless Mouse")).toBeInTheDocument();
    expect(screen.getByText("Mechanical Keyboard")).toBeInTheDocument();
  });

  it("increments and decrements the quantity input using + and - buttons", async () => {
    const user = userEvent.setup();
    const setProductsMock = vi.fn();

    renderShop({
      products: mockProducts.map((item) => ({ ...item })),
      setProducts: setProductsMock,
      loading: false,
      error: null,
    });

    const quantityInputs = screen.getAllByLabelText(/quantity/i);
    const plusButtons = screen.getAllByRole("button", { name: /add 1 to the quantity/i });
    const minusButtons = screen.getAllByRole("button", { name: /subtract 1 from the quantity/i });

    // Click "+" twice on the first product ('' -> 1 -> 2)
    await user.click(plusButtons[0]);
    await user.click(plusButtons[0]);
    expect(quantityInputs[0]).toHaveValue(2);

    // Click "-" once on the first product (2 -> 1)
    await user.click(minusButtons[0]);
    expect(quantityInputs[0]).toHaveValue(1);
  });

  it("updates product quantity and calls setProducts when Add to cart is clicked", async () => {
    const user = userEvent.setup();
    const setProductsMock = vi.fn();

    renderShop({
      products: mockProducts.map((item) => ({ ...item })),
      setProducts: setProductsMock,
      loading: false,
      error: null,
    });

    const quantityInputs = screen.getAllByLabelText(/quantity/i);
    await user.type(quantityInputs[0], "3");

    const addButtons = screen.getAllByRole("button", { name: /add to cart/i });
    await user.click(addButtons[0]);

    expect(setProductsMock).toHaveBeenCalledWith([
      { id: 1, title: "Wireless Mouse", price: 25, image: "mouse.jpg", qty: "3" },
      { id: 2, title: "Mechanical Keyboard", price: 80, image: "keyboard.jpg" },
    ]);
  });
});
