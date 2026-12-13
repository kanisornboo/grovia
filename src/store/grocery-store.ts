import type { GroceryCategory, GroceryPriority } from "@/lib/grocery-constants";

import { create } from "zustand";
import { getClerkInstance } from "@clerk/expo";

export type { GroceryCategory, GroceryPriority };

export type GroceryItem = {
  id: string;
  name: string;
  category: GroceryCategory;
  quantity: number;
  purchased: boolean;
  priority: GroceryPriority;
  /** Family member who added the item (null for items created before this was tracked) */
  addedBy?: string | null;
  /** Family member who bought the item; null while not bought */
  purchasedBy?: string | null;
};

export type CreateItemInput = {
  name: string;
  category: GroceryCategory;
  quantity: number;
  priority: GroceryPriority;
};

type ItemsResponse = { items: GroceryItem[] };
type ItemResponse = { item: GroceryItem };

class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code?: string
  ) {
    super(message);
  }
}

/** fetch() wrapper that sends the Clerk session token and turns error responses into ApiError. */
async function api<T>(path: string, init: { method?: string; body?: unknown } = {}): Promise<T> {
  const token = await getClerkInstance().session?.getToken();

  const res = await fetch(path, {
    method: init.method ?? "GET",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: init.body === undefined ? undefined : JSON.stringify(init.body)
  });

  const payload = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ApiError(payload.error ?? `Request failed (${res.status})`, res.status, payload.code);
  }
  return payload as T;
}

const isNotFamily = (error: unknown) =>
  error instanceof ApiError && error.status === 403 && error.code === "not_family";

/**
 * Number of writes in flight. Background syncs are skipped while > 0 so a
 * refresh can't overwrite a change the user just made.
 */
let pendingMutations = 0;
const trackMutation = async <T>(run: () => Promise<T>): Promise<T> => {
  pendingMutations += 1;
  try {
    return await run();
  } finally {
    pendingMutations -= 1;
  }
};

type GroceryStoreState = {
  items: GroceryItem[];
  isLoading: boolean;
  error: string | null;
  /** True when the signed-in account isn't on the family list (FAMILY_EMAILS) */
  accessDenied: boolean;
  /** `silent` = background sync: no spinner, failures only logged */
  loadItems: (options?: { silent?: boolean }) => Promise<void>;
  /** Resolves to the created item, or undefined if it failed (see `error`) */
  addItems: (input: CreateItemInput) => Promise<GroceryItem | undefined>;
  updateQuantity: (id: string, quantity: number) => Promise<void>;
  togglePurchased: (id: string) => Promise<void>;
  removeItem: (id: string) => Promise<void>;
  clearPurchased: () => Promise<void>;
  /** Clear everything, e.g. after signing out */
  reset: () => void;
};

const initialState = {
  items: [] as GroceryItem[],
  isLoading: false,
  error: null as string | null,
  accessDenied: false
};

export const useGroceryStore = create<GroceryStoreState>((set, get) => {
  const handleError = (error: unknown) => {
    if (isNotFamily(error)) {
      set({ accessDenied: true, items: [] });
      return;
    }
    console.error(error);
    set({ error: error instanceof Error ? error.message : String(error) });
  };

  const replaceItem = (item: GroceryItem) =>
    set((state) => ({ items: state.items.map((current) => (current.id === item.id ? item : current)) }));

  return {
    ...initialState,

    loadItems: async ({ silent = false } = {}) => {
      if (silent && pendingMutations > 0) return;
      if (!silent) set({ isLoading: true, error: null });

      try {
        const { items } = await api<ItemsResponse>("/api/items");
        // A change may have started while we were fetching; keep the newer local state.
        if (silent && pendingMutations > 0) return;
        set({ items, accessDenied: false });
      } catch (error) {
        if (silent && !isNotFamily(error)) {
          console.warn("Background sync failed", error);
          return;
        }
        handleError(error);
      } finally {
        if (!silent) set({ isLoading: false });
      }
    },

    // Not optimistic: the server creates the id and records who added it.
    addItems: async (input) => {
      set({ isLoading: true, error: null });
      try {
        const { item } = await trackMutation(() =>
          api<ItemResponse>("/api/items", { method: "POST", body: input })
        );
        set((state) => ({ items: [item, ...state.items] }));
        return item;
      } catch (error) {
        handleError(error);
        return undefined;
      } finally {
        set({ isLoading: false });
      }
    },

    // Optimistic: update the screen first, undo if the server says no.
    updateQuantity: async (id, quantity) => {
      const previous = get().items.find((item) => item.id === id);
      if (!previous) return;

      const nextQuantity = Math.min(99, Math.max(1, Math.round(quantity)));
      if (nextQuantity === previous.quantity) return;

      set({ error: null });
      replaceItem({ ...previous, quantity: nextQuantity });

      try {
        const { item } = await trackMutation(() =>
          api<ItemResponse>(`/api/items/${id}`, { method: "PATCH", body: { quantity: nextQuantity } })
        );
        replaceItem(item);
      } catch (error) {
        replaceItem(previous);
        handleError(error);
      }
    },

    togglePurchased: async (id) => {
      const previous = get().items.find((item) => item.id === id);
      if (!previous) return;

      const purchased = !previous.purchased;
      set({ error: null });
      replaceItem({ ...previous, purchased, purchasedBy: purchased ? previous.purchasedBy : null });

      try {
        const { item } = await trackMutation(() =>
          api<ItemResponse>(`/api/items/${id}`, { method: "PATCH", body: { purchased } })
        );
        replaceItem(item); // includes who bought it
      } catch (error) {
        replaceItem(previous);
        handleError(error);
      }
    },

    removeItem: async (id) => {
      const items = get().items;
      const index = items.findIndex((item) => item.id === id);
      if (index === -1) return;
      const removed = items[index];

      set({ error: null, items: items.filter((item) => item.id !== id) });

      try {
        await trackMutation(() => api(`/api/items/${id}`, { method: "DELETE" }));
      } catch (error) {
        // Put it back where it was
        set((state) => {
          const restored = [...state.items];
          restored.splice(Math.min(index, restored.length), 0, removed);
          return { items: restored };
        });
        handleError(error);
      }
    },

    clearPurchased: async () => {
      const removed = get().items.filter((item) => item.purchased);
      if (removed.length === 0) return;

      set((state) => ({ error: null, items: state.items.filter((item) => !item.purchased) }));

      try {
        await trackMutation(() => api("/api/items/clear-purchased", { method: "POST" }));
      } catch (error) {
        set((state) => ({ items: [...state.items, ...removed] }));
        handleError(error);
      }
    },

    reset: () => set(initialState)
  };
});
