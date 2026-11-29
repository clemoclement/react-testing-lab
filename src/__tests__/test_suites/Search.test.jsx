import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, test, expect } from "vitest";
import App from "../../components/App";
import { mockFetch } from "../mockFetch";

beforeEach(() => mockFetch());

test("typing in search filters the displayed transactions", async () => {
  render(<App />);
  await screen.findByText("Coffee");

  await userEvent.type(screen.getByPlaceholderText(/search your recent transactions/i), "bus");

  expect(screen.getByText("Bus")).toBeInTheDocument();
  expect(screen.queryByText("Coffee")).not.toBeInTheDocument();
});
