import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import App from "./App";

const hasName = (expected: string) => (name: string) =>
  name.replace(/\s+/g, " ").trim() === expected;

test("switches visible portfolio text from English to Chinese", async () => {
  const user = userEvent.setup();

  render(<App />);

  expect(screen.getByRole("heading", { name: hasName("AT THE EDGE OF VOICE") })).toBeInTheDocument();

  await user.click(screen.getByRole("button", { name: /switch language/i }));

  expect(screen.getByText("边缘之地")).toBeInTheDocument();
  expect(screen.getByText("身份先于自我发声之时")).toBeInTheDocument();
});

test("uses public in-page links for archive cards", () => {
  render(<App />);

  const archiveLinks = screen.getAllByRole("link");
  const hrefs = archiveLinks.map((link) => link.getAttribute("href"));

  expect(hrefs).toEqual(["/#archive-research", "/#archive-works", "/#archive-programme"]);
  expect(hrefs.some((href) => href?.includes("figma.com"))).toBe(false);
  expect(document.getElementById("archive-research")).toBeInTheDocument();
  expect(document.getElementById("archive-works")).toBeInTheDocument();
  expect(document.getElementById("archive-programme")).toBeInTheDocument();
});
