import { render, screen, fireEvent } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, test, expect } from "vitest";
import App from "../../components/App";
import { mockFetch } from "../mockFetch";

beforeEach(() => mockFetch());

test("adds a new transaction to the page and sends a POST request", async () => {
  const { container } = render(<App />);
  await screen.findByText("Coffee");

  fireEvent.change(container.querySelector('input[name="date"]'), {
    target: { value: "2024-01-03" },
  });
  await userEvent.type(screen.getByPlaceholderText("Description"), "Lunch");
  await userEvent.type(screen.getByPlaceholderText("Category"), "Food");
  await userEvent.type(screen.getByPlaceholderText("Amount"), "12");
  await userEvent.click(screen.getByRole("button", { name: /add transaction/i }));

  expect(await screen.findByText("Lunch")).toBeInTheDocument();
  expect(fetch).toHaveBeenCalledWith(
    "http://localhost:6001/transactions",
    expect.objectContaining({ method: "POST" })
  );
});