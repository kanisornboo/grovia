import { AppState } from "react-native";
import { useEffect } from "react";
import { useGroceryStore } from "@/store/grocery-store";

/** How often to quietly re-fetch the list while the app is open */
const SYNC_INTERVAL_MS = 15_000;

/**
 * Keeps the family list fresh so everyone sees each other's changes:
 * - re-fetches when the app comes back to the foreground
 * - re-fetches every 15 seconds while the app is in the foreground
 * - pauses while the app is in the background (no wasted requests)
 *
 * Background syncs are silent (no spinner) and skip while a change is being saved.
 */
export function useLiveSync(enabled: boolean) {
  const loadItems = useGroceryStore((state) => state.loadItems);

  useEffect(() => {
    if (!enabled) return;

    let interval: ReturnType<typeof setInterval> | null = null;
    const sync = () => loadItems({ silent: true });

    const start = () => {
      interval ??= setInterval(sync, SYNC_INTERVAL_MS);
    };
    const stop = () => {
      if (interval) clearInterval(interval);
      interval = null;
    };

    if (AppState.currentState === "active") start();

    const subscription = AppState.addEventListener("change", (state) => {
      if (state === "active") {
        sync();
        start();
      } else {
        stop();
      }
    });

    return () => {
      stop();
      subscription.remove();
    };
  }, [enabled, loadItems]);
}
