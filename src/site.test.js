/* Checks over the whole site: titles, one h1 on every page, and links that lead somewhere. */
import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";
import routes from "./routes-meta.json";
import posts from "./data/posts.json";
import { CLASSES } from "./data/timetable";
import { cartTotals, readCart } from "./lib/cart";
import { withSlash } from "./lib/useHead";

beforeAll(() => {
  window.scrollTo = () => {};
});
afterEach(cleanup);

const open = (path) =>
  render(
    <MemoryRouter initialEntries={[path]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </MemoryRouter>,
  ).container;

test("titles and descriptions are unique and fit a result page", () => {
  for (const field of ["path", "title", "description"]) expect(new Set(routes.map((route) => route[field])).size).toBe(routes.length);
  routes.forEach((route) => {
    expect(route.title.length).toBeLessThan(60);
    expect(route.description.length).toBeLessThan(155);
    expect(route.description.length).toBeGreaterThan(90);
  });
});

test("every article has a route", () => {
  posts.forEach((post) => expect(routes.some((route) => route.path === `/blog/${post.id}/`)).toBe(true));
});

test.each(routes.map((route) => [route.path]))("%s has one h1, real text and links that exist", (path) => {
  const page = open(path);
  expect(page.querySelectorAll("h1")).toHaveLength(1);
  expect(page.querySelector("main").textContent.length).toBeGreaterThan(path === "/cart/" ? 100 : 500);
  expect(document.title).toBe(routes.find((route) => route.path === path).title);
  page.querySelectorAll('a[href^="/"]').forEach((link) => {
    const to = link.getAttribute("href").split("?")[0];
    expect(to.endsWith("/")).toBe(true);
    expect(routes.some((route) => route.path === withSlash(to))).toBe(true);
  });
  page.querySelectorAll("img").forEach((image) => expect(image.hasAttribute("alt")).toBe(true));
  expect(page.textContent).not.toMatch(/\u2014/);
});

test("an unknown address and an unknown article say so", () => {
  expect(open("/nothing/").querySelector("h1").textContent).toBe("No page at this address");
  cleanup();
  expect(open("/blog/99/").querySelector("h1").textContent).toBe("No page at this address");
});

test("the number of classes in the texts is the real one", () => {
  expect(CLASSES).toHaveLength(22);
});

test("a stored basket is cleaned before it is used", () => {
  expect(readCart({ 1: 2, 2: 0, 3: "x", 99: 4, 5: 500 })).toEqual({ 1: 2, 5: 20 });
  expect(readCart("broken")).toEqual({});
  expect(cartTotals({ 1: 2 })).toEqual({ count: 2, price: 47.98 });
});
