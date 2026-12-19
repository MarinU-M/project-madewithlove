import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./components/App/App";
import { getPatterns } from "./utils/api";

jest.mock("./utils/api");

beforeEach(() => {
  getPatterns.mockResolvedValue({ patterns: [] });
});

test("renders the home page with the inspo button", async () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );
  expect(await screen.findByText("Need inspo?")).toBeInTheDocument();
  expect(screen.getByText("MadeWithLove")).toBeInTheDocument();
});
