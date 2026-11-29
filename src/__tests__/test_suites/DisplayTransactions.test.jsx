import { render, screen } from "@testing-library/react";
import { beforeEach, test, expect } from "vitest";
import App from "../../components/App";
import { mockFetch } from "../mockFetch";

beforeEach(() => mockFetch());

test("displays transactions on startup", async () => {
  render(<App />);

  expect(await screen.findByText("Coffee")).toBeInTheDocument();
  expect(await screen.findByText("Bus")).toBeInTheDocument();
  expect(fetch).toHaveBeenCalledWith("http://localhost:6001/transactions");
});