import { useMemo, useState, type ReactNode } from "react";
import { CommandPaletteContext, type CommandPaletteContextValue } from "./command-palette-context";

type Props = { children: ReactNode };

export function CommandPaletteProvider({ children }: Props) {
  const [open, setOpen] = useState(false);

  const value = useMemo<CommandPaletteContextValue>(
    () => ({ open, setOpen }),
    [open],
  );

  return (
    <CommandPaletteContext.Provider value={value}>
      {children}
    </CommandPaletteContext.Provider>
  );
}
