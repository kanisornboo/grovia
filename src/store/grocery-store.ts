import { create } from "zustand";

export type GroceryCategory = "Produce" | "Dairy" | "Bakery" | "Pantry" | "Snacks";
export type GroceryPriority = "low" | "medium" | "high";

export type GroceryItem = {
  id: string;
  name: string;
  category: GroceryCategory;
  quantity: number;
  purchased: boolean;
  priority: GroceryPriority;
};

export type CreateItemInput = {
  name: string;
  category: GroceryCategory;
  quantity: number;
  priority: GroceryPriority;
};

type ItemsResponse = {
  items: GroceryItem[];
};

type ItemResponse = {
  item: GroceryItem;
};

type GroceryStoreState = {
  items: GroceryItem[];
  isLoading: boolean;
  error: string | null;
  loadItems: () => Promise<void>;
  addItems: (input: CreateItemInput) => Promise<GroceryItem | void>;
  updateQuantity: (id: string, quantity: number) => void;
  togglePurchased: (id: string) => void;
  removeItem: (id: string) => void;
  clearPurchased: () => void;
};

export const useGroceryStore = create<GroceryStoreState>((set, get) => ({
  items: [],
  isLoading: false,
  error: null,
  loadItems: async () => {
    set({ isLoading: true, error: null });
    try {
      const res = await fetch("/api/items");
      const payload = (await res.json()) as ItemsResponse;

      if (!res.ok) {
        throw new Error("Failed to load items");
      }

      set({ items: payload.items });
    } catch (error) {
      console.error(error);
      set({ error: (error as Error).message });
    } finally {
      set({ isLoading: false });
    }
  },
  addItems: async (input) => {
    set({ isLoading: true, error: null });
    try {
      const res = await fetch("/api/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: input.name,
          category: input.category,
          quantity: input.quantity,
          priority: input.priority
        })
      });
      const payload = (await res.json()) as ItemResponse & { error?: string };

      // Don't add anything to the list unless the server actually created the item
      if (!res.ok || !payload.item) {
        throw new Error(payload.error ?? "Failed to add item");
      }

      // Add the new item to the beginning of the items array
      set((state) => ({
        items: [payload.item, ...state.items]
      }));

      // Return the newly added item
      return payload.item;
    } catch (error) {
      set({ error: (error as Error).message });
    } finally {
      set({ isLoading: false });
    }
  },
  updateQuantity: async (id: string, quantity: number) => {
    // we'r setting max to 1 to ensure quantity is never less than 1
    const nextQuantity = Math.max(1, quantity);
    set({ error: null });

    try {
      const res = await fetch(`/api/items/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity: nextQuantity })
      });
      if (!res.ok) {
        throw new Error("Failed to update quantity");
      }
      const payload = (await res.json()) as ItemResponse;

      // Update the item in the state with the new quantity from the server response
      // We replace the entire item with the updated item from the server response to ensure all fields are up-to-date
      set((state) => ({
        items: state.items.map((item) => (item.id === id ? payload.item : item))
      }));
    } catch (error) {
      set({ error: (error as Error).message });
    }
  },
  togglePurchased: async (id: string) => {
    // Find the current item in the state by its ID
    // If the item doesn't exist, exit early
    // using get() to check the current state. get() method is provided by the store to access the current state outside of the set function. it comes from the zustand store API.
    const currentItem = get().items.find((item) => item.id === id);
    if (!currentItem) return;

    // Determine the next purchased state by toggling the current purchased value of the current item
    // This ensures that the UI reflects the correct purchased state immediately, even before any server confirmation.
    const nextPurchased = !currentItem.purchased;
    set({ error: null });

    try {
      const res = await fetch(`/api/items/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ purchased: nextPurchased })
      });
      if (!res.ok) {
        throw new Error("Failed to update purchased state");
      }
    } catch (error) {
      set({ error: (error as Error).message });
    }

    // Update the UI to reflect the new purchased state immediately, even if the server request fails
    // This ensures that the UI remains responsive and reflects the user's action immediately, providing a better user experience.
    set({
      items: get().items.map((item) =>
        item.id === id ? { ...item, purchased: nextPurchased } : item
      )
    });
  },
  removeItem: async (id: string) => {
    set({ error: null });
    try {
      const res = await fetch(`/api/items/${id}`, {
        method: "DELETE"
      });
      if (!res.ok) {
        throw new Error("Failed to remove item");
      }

      // Update the state to remove the item immediately after a successful server response
      // This ensures that the UI reflects the removal immediately after the server confirms the deletion.
      set((state) => {
        return {
          items: state.items.filter((item) => item.id !== id)
        };
      });
    } catch (error) {
      set({ error: (error as Error).message });
    }
    set({
      items: get().items.filter((item) => item.id !== id)
    });
  },
  clearPurchased: async () => {
    set({ error: null });
    try {
      const res = await fetch(`/api/items/clear-purchased`, {
        method: "POST"
      });
      if (!res.ok) {
        throw new Error("Failed to clear purchased items");
      }

      // Update the state to remove all purchased items immediately after a successful server response
      // This ensures that the UI reflects the removal immediately after the server confirms the action.
      const items = get().items.filter((item) => !item.purchased);
      set({ items });
    } catch (error) {
      set({ error: (error as Error).message });
    }
    set({
      items: get().items.filter((item) => !item.purchased)
    });
  }
}));
