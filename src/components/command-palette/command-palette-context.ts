import { createContext, useContext } from "react";

export type CommandPaletteContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
};

export const CommandPaletteContext = createContext<CommandPaletteContextValue | null>(null);

export function useCommandPalette(): CommandPaletteContextValue {
  const value = useContext(CommandPaletteContext);
  if (!value) {
    throw new Error("useCommandPalette must be used within CommandPaletteProvider.");
  }
  return value;
}
