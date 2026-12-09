import { useEffect, useState } from "react";

export type StoreView = "blueprints" | "imports";
export type BlueprintCurrency = "credits" | "tradeCoins";

interface StoreViewState {
  view: StoreView;
  currency: BlueprintCurrency;
}

const defaultState: StoreViewState = { view: "blueprints", currency: "credits" };

const STORAGE_KEY = "legendStoreView";

function loadFromStorage(): StoreViewState {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw) as Partial<StoreViewState>;
    return {
      view: parsed.view === "imports" ? "imports" : "blueprints",
      currency: parsed.currency === "tradeCoins" ? "tradeCoins" : "credits",
    };
  } catch {
    return defaultState;
  }
}

export function useLegendStoreView() {
  const [state, setState] = useState<StoreViewState>(loadFromStorage);

  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const selectBlueprints = (currency?: BlueprintCurrency) =>
    setState((prev) => ({ view: "blueprints", currency: currency ?? prev.currency }));

  const selectImports = () => setState((prev) => ({ ...prev, view: "imports" }));

  return { view: state.view, currency: state.currency, selectBlueprints, selectImports };
}