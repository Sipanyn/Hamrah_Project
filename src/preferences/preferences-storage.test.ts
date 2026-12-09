import { describe, expect, it } from "vitest";
import { getInitialPreferences, persistPreferences } from "./preferences-storage";

describe("preferences storage", () => {
  it("returns defaults when nothing is saved", () => {
    expect(getInitialPreferences()).toEqual({ locale: "en", theme: "light" });
  });

  it("persists and restores both locale and theme", () => {
    persistPreferences({ locale: "fa", theme: "dark" });
    expect(getInitialPreferences()).toEqual({ locale: "fa", theme: "dark" });
  });

  it("falls back to defaults on corrupt JSON", () => {
    window.localStorage.setItem("nova-preferences", "{not json");
    expect(getInitialPreferences()).toEqual({ locale: "en", theme: "light" });
  });

  it("rejects invalid saved values instead of trusting them", () => {
    window.localStorage.setItem(
      "nova-preferences",
      JSON.stringify({ locale: "de", theme: "purple" }),
    );
    expect(getInitialPreferences()).toEqual({ locale: "en", theme: "light" });
  });
});
