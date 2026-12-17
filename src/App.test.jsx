import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createMemoryRouter, RouterProvider } from "react-router";
import { describe, it, expect, vi } from "vitest";
import routes from "./routes";

describe("App integration tests", () => {
  it("navigates between Home, Shop, and Cart when Navbar links are clicked", async () => {
    const user = userEvent.setup();

    window.fetch = vi.fn(() =>
      Promise.resolve({
        status: 200,
        json: () =>
          Promise.resolve([
            { id: 1, title: "Backpack", price: 50, image: "bag.jpg" },
          ]),
      })
    );

    // 1. Start at "/home"
    const router = createMemoryRouter(routes, { initialEntries: ["/home"] });
    render(<RouterProvider router={router} />);
    expect(screen.getByText("Shop all beauty & care")).toBeInTheDocument();

    // 2. Click "Shop" link -> verify Shop page loads
    await user.click(screen.getByRole("link", { name: /shop/i }));
    expect(await screen.findByText("Backpack")).toBeInTheDocument();

    // 3. Click "Cart" link -> verify Cart page loads
    await user.click(screen.getByRole("link", { name: /cart/i }));
    expect(screen.getByText("Your cart is empty")).toBeInTheDocument();

    // 4. Click "Home" link -> verify Home page loads again
    await user.click(screen.getByRole("link", { name: /home/i }));
    expect(screen.getByText("Shop all beauty & care")).toBeInTheDocument();
  });

  it("adds a product in Shop, updates Navbar count, and displays it in Cart", async () => {
    const user = userEvent.setup();

    window.fetch = vi.fn(() =>
      Promise.resolve({
        status: 200,
        json: () =>
          Promise.resolve([
            { id: 1, title: "Backpack", price: 50, image: "bag.jpg" },
          ]),
      })
    );

    const router = createMemoryRouter(routes, { initialEntries: ["/shop"] });
    render(<RouterProvider router={router} />);

    // 1. Wait for product to load
    expect(await screen.findByText("Backpack")).toBeInTheDocument();

    // 2. Click "Add to cart" and verify Navbar count changes to 1
    await user.click(screen.getByRole("button", { name: /add to cart/i }));
    expect(screen.getByRole("link", { name: /cart/i })).toHaveTextContent("1");

    // 3. Navigate to Cart and verify the item and quantity appear
    await user.click(screen.getByRole("link", { name: /cart/i }));
    expect(screen.getByText("Backpack")).toBeInTheDocument();
    expect(screen.getByLabelText("quantity")).toHaveTextContent("1");
  });

  it("displays 'Server error' when fetch returns status >= 400", async () => {
    window.fetch = vi.fn(() =>
      Promise.resolve({
        status: 500,
      })
    );

    const router = createMemoryRouter(routes, { initialEntries: ["/shop"] });
    render(<RouterProvider router={router} />);

    expect(await screen.findByText("Server error")).toBeInTheDocument();
  });
});
