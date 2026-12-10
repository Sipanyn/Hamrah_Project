
import { useCallback, useEffect, useRef } from "react";
import type { RefObject, KeyboardEvent } from "react";
import { optionId } from "./command-palette.constants";
import type { CommandItem } from "./command-palette.types";
type Props = {
  open: boolean;
  toggle: (next: boolean) => void;
  results: CommandItem[];
  activeIndex: number;
  setActiveIndex: (index: number) => void;
  activate: (item: CommandItem | undefined) => void;
  inputRef: RefObject<HTMLInputElement | null>;
};
export function useCommandPaletteKeyboard({
  open, toggle, results, activeIndex, setActiveIndex, activate, inputRef,
}: Props) {
  const close = useCallback(() => toggle(false), [toggle]);
  // Only scroll the list for keyboard navigation. Hovering with the mouse
  // used to trigger scrollIntoView and nudged the list, clipping the first
  // group title.
  const keyboardNav = useRef(false);

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        toggle(!open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, toggle]);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement instanceof HTMLElement
      ? document.activeElement : null;
    inputRef.current?.focus();
    return () => previous?.focus();
  }, [open, inputRef]);

  useEffect(() => {
    if (!open || !keyboardNav.current) return;
    keyboardNav.current = false;
    document.getElementById(
      optionId(results[activeIndex]?.id ?? ""),
    )?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, open, results]);

  const onInputKeyDown = useCallback((event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      close();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      keyboardNav.current = true;
      setActiveIndex((activeIndex + 1) % (results.length || 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      keyboardNav.current = true;
      setActiveIndex((activeIndex - 1 + results.length) % (results.length || 1));
    } else if (event.key === "Home") {
      event.preventDefault();
      keyboardNav.current = true;
      setActiveIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      keyboardNav.current = true;
      setActiveIndex(Math.max(0, results.length - 1));
    } else if (event.key === "Enter") {
      event.preventDefault();
      activate(results[activeIndex]);
    }
  }, [activeIndex, activate, close, results, setActiveIndex]);

  return { onInputKeyDown, close };
}
