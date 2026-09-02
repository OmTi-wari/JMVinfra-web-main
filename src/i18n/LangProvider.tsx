/**
 * LangProvider – compatibility stub.
 *
 * The TanStack SSR split bundles reference this module from a previous build.
 * This stub provides the expected context/hook so hydration succeeds cleanly.
 * The app currently doesn't need i18n — language is always "en".
 */
import { createContext, useContext, type ReactNode } from "react";

type Lang = "en";

const LangContext = createContext<Lang>("en");

export function LangProvider({ children }: { children: ReactNode }) {
  return <LangContext.Provider value="en">{children}</LangContext.Provider>;
}

/** Returns the active language string. Always "en" in this build. */
export function useLang(): Lang {
  return useContext(LangContext);
}
