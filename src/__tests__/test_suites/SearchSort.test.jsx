import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, test, expect } from "vitest";
import App from "../../components/App";
import { mockFetch } from "../mockFetch";

beforeEach(() => mockFetch());

test("page updates when the search input changes", async () => {
  render(<App />);
  await screen.findByText("Coffee");

  const input = screen.getByPlaceholderText(/search your recent transactions/i);
  await userEvent.type(input, "coffee");

  expect(screen.getByText("Coffee")).toBeInTheDocument();
  expect(screen.queryByText("Bus")).not.toBeInTheDocument();
});