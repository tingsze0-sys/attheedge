import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import App from "./App";

const hasName = (expected: string) => (name: string) =>
  name.replace(/\s+/g, " ").trim() === expected;

const archiveRoutes = [
  {
    path: "/archive/research-site-archive",
    title: "Research & Site Archive",
    itemCount: 4,
    item: "01 / Mind Map",
  },
  {
    path: "/archive/selected-works-path",
    title: "Selected Works Path",
    itemCount: 10,
    item: "01 / Mona Hatoum",
    finalItem: "10 / At the Threshold",
  },
  {
    path: "/archive/public-programme-brochure",
    title: "Print",
    itemCount: 14,
    item: "01 / Cover",
    finalItem: "14 / Acknowledgements",
  },
];

test("switches visible portfolio text from English to Chinese", async () => {
  const user = userEvent.setup();

  render(<App />);

  expect(screen.getByRole("heading", { name: hasName("AT THE EDGE OF VOICE") })).toBeInTheDocument();

  await user.click(screen.getByRole("button", { name: /switch language/i }));

  expect(screen.getByText("边缘之地")).toBeInTheDocument();
  expect(screen.getByText("身份先于自我发声之时")).toBeInTheDocument();
});

test("keeps the selected language on archive pages", async () => {
  const user = userEvent.setup();

  render(<App />);

  await user.click(screen.getByRole("button", { name: /switch language/i }));
  cleanup();
  window.history.pushState({}, "", "/archive/public-programme-brochure");

  render(<App />);

  expect(screen.getByRole("heading", { name: "Print" })).toBeInTheDocument();
  expect(screen.getByText("02 / 策展陈述")).toBeInTheDocument();
});

test("links archive cards to distinct public pages", () => {
  render(<App />);

  const archiveLinks = screen.getAllByRole("link");
  const hrefs = archiveLinks.map((link) => link.getAttribute("href"));

  expect(hrefs).toEqual(archiveRoutes.map((route) => route.path));
  expect(hrefs.some((href) => href?.includes("figma.com"))).toBe(false);
});

archiveRoutes.forEach(({ path, title, itemCount, item, finalItem }) => {
  test(`renders ${title} as a distinct archive page`, () => {
    window.history.pushState({}, "", path);

    render(<App />);

    expect(screen.getByRole("heading", { name: title })).toBeInTheDocument();
    expect(screen.getByText(item)).toBeInTheDocument();
    expect(screen.queryByText(/snow white/i)).not.toBeInTheDocument();
    if (finalItem) {
      expect(screen.getByText(finalItem)).toBeInTheDocument();
    }
    expect(screen.getAllByRole("article")).toHaveLength(itemCount);
    expect(screen.getAllByRole("link")).toHaveLength(itemCount);
    expect(screen.getAllByRole("link").every((link) => link.getAttribute("href")?.endsWith(".jpg"))).toBe(true);
  });
});
