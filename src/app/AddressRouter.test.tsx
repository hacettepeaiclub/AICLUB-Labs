// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { LanguageProvider, useLanguage } from "@/i18n";
import { installLocalStorage, installMatchMedia, restoreDom } from "@/test/dom";
import { AddressRouter } from "./AddressRouter";

const address = () => window.location.pathname + window.location.search + window.location.hash;

function Page() {
  const { pathname } = useLocation();
  const { setLanguage } = useLanguage();
  const navigate = useNavigate();
  const [count, setCount] = useState(0);
  return (
    <>
      <p data-testid="page">{pathname}</p>
      <Link to="/">home</Link>
      <Link to="/labs/pca/">pca</Link>
      <button onClick={() => setCount(count + 1)}>count {count}</button>
      <button onClick={() => setLanguage("tr")}>tr</button>
      <button onClick={() => setLanguage("en")}>en</button>
      <button onClick={() => navigate(-1)}>back</button>
    </>
  );
}

const open = (at: string) => {
  window.history.replaceState(null, "", at);
  render(
    <LanguageProvider>
      <AddressRouter>
        <Page />
      </AddressRouter>
    </LanguageProvider>,
  );
};
const page = () => screen.getByTestId("page").textContent;
const href = (name: string) => screen.getByRole("link", { name }).getAttribute("href");
const click = (name: string | RegExp) => fireEvent.click(screen.getByRole("button", { name }));

beforeEach(async () => {
  installLocalStorage();
  installMatchMedia(false);
  const { preloadLanguage } = await import("@/i18n");
  await preloadLanguage("tr");
});
afterEach(() => {
  cleanup();
  restoreDom();
  vi.restoreAllMocks();
});

describe("AddressRouter", () => {
  it("shows the same page at both addresses, and links within the language", () => {
    open("/tr/labs/pca/");
    expect(page()).toBe("/labs/pca/");
    expect([href("home"), href("pca")]).toEqual(["/tr/", "/tr/labs/pca/"]);
    cleanup();

    open("/labs/pca/");
    expect(page()).toBe("/labs/pca/");
    expect([href("home"), href("pca")]).toEqual(["/", "/labs/pca/"]);
  });

  it("gives a Turkish visitor the Turkish address without its closing slash too", () => {
    open("/tr");
    expect(page()).toBe("/");
    expect(address()).toBe("/tr/");
  });

  it("follows a switch in place: same page, same state, no new history entry", async () => {
    open("/labs/pca/?k=2#top");
    const entries = window.history.length;
    click(/count/);

    click("tr");
    await waitFor(() => expect(address()).toBe("/tr/labs/pca/?k=2#top"));
    expect(page()).toBe("/labs/pca/");
    expect(screen.getByRole("button", { name: "count 1" })).toBeTruthy();
    expect(window.history.length).toBe(entries);

    click("en");
    await waitFor(() => expect(address()).toBe("/labs/pca/?k=2#top"));
    expect(screen.getByRole("button", { name: "count 1" })).toBeTruthy();
  });

  it("does not report a switch to the analytics script as a page view", async () => {
    const counted = vi.spyOn(window.history, "replaceState");
    open("/labs/pca/");
    counted.mockClear();
    click("tr");
    await waitFor(() => expect(address()).toBe("/tr/labs/pca/"));
    expect(counted).not.toHaveBeenCalled();
  });

  it("keeps the chosen language when going back past a switch", async () => {
    open("/");
    fireEvent.click(screen.getByRole("link", { name: "pca" }));
    expect(address()).toBe("/labs/pca/");
    click("tr");
    await waitFor(() => expect(address()).toBe("/tr/labs/pca/"));

    await act(async () => {
      click("back");
      await new Promise((resolve) => setTimeout(resolve, 50));
    });
    expect(page()).toBe("/");
    expect(address()).toBe("/tr/");
  });
});
