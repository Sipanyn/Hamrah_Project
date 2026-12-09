
import { useCallback, useRef, useState } from "react";
import { usePreferences } from "@/preferences/use-preferences";
import { useCommandPalette } from "./command-palette-context";
import { useCommandItems } from "./use-command-items";
import { useCommandPaletteKeyboard } from "./use-command-palette-keyboard";
import CommandPaletteDialog from "./command-palette-dialog";
import type { CommandItem } from "./command-palette.types";

export default function CommandPalette() {
  const { locale, direction } = usePreferences();
  const { open, setOpen } = useCommandPalette();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const { results, flatIndexById, t } = useCommandItems(query);

  const toggle = useCallback((next: boolean) => {
    setOpen(next);
    if (next) {
      setQuery("");
      setActiveIndex(0);
    }
  }, [setOpen]);

  const activate = useCallback((item: CommandItem | undefined) => {
    if (!item) return;
    toggle(false);
    item.run();
  }, [toggle]);

  const { onInputKeyDown, close } = useCommandPaletteKeyboard({
    open, toggle, results, activeIndex,
    setActiveIndex, activate, inputRef,
  });

  if (!open) return null;

  return (
    <CommandPaletteDialog
      locale={locale}
      direction={direction}
      t={t}
      query={query}
      setQuery={(value) => {
        setQuery(value);
        setActiveIndex(0);
      }}
      inputRef={inputRef}
      onInputKeyDown={onInputKeyDown}
      results={results}
      activeIndex={activeIndex}
      flatIndexById={flatIndexById}
      setActiveIndex={setActiveIndex}
      activate={(item) => activate(item)}
      close={close}
    />
  );
}
