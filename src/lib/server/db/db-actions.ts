import { desc, eq } from "drizzle-orm";

import type { GroceryCategory, GroceryPriority } from "@/lib/grocery-constants";
import { db } from "./client";
import { groceryItems } from "./schema";

/** All grocery items, most recently changed first. */
export const listGroceryItems = async () => {
  return db.select().from(groceryItems).orderBy(desc(groceryItems.updated_at));
};

/** Insert an item and return the created row. Inputs are validated by the API route. */
export const createGroceryItem = async (item: {
  name: string;
  category: GroceryCategory;
  quantity: number;
  priority: GroceryPriority;
  addedBy: string;
}) => {
  const [created] = await db
    .insert(groceryItems)
    .values({
      id: crypto.randomUUID(),
      name: item.name,
      quantity: item.quantity,
      category: item.category,
      priority: item.priority,
      purchased: false,
      addedBy: item.addedBy,
      purchasedBy: null,
      updated_at: Date.now()
    })
    .returning();

  return created;
};

/**
 * Mark an item bought (recording who bought it) or not bought.
 * Returns the updated row, or null if no item has that id.
 */
export const setGroceryItemPurchased = async (
  id: string,
  purchased: boolean,
  purchasedBy: string
) => {
  const [updated] = await db
    .update(groceryItems)
    .set({
      purchased,
      purchasedBy: purchased ? purchasedBy : null,
      updated_at: Date.now()
    })
    .where(eq(groceryItems.id, id))
    .returning();

  return updated ?? null;
};

/** Set an item's quantity. Returns the updated row, or null if no item has that id. */
export const setGroceryItemQuantity = async (id: string, quantity: number) => {
  const [updated] = await db
    .update(groceryItems)
    .set({ quantity, updated_at: Date.now() })
    .where(eq(groceryItems.id, id))
    .returning();

  return updated ?? null;
};

/** Delete an item. Returns the deleted row, or null if no item has that id. */
export const deleteGroceryItem = async (id: string) => {
  const [deleted] = await db.delete(groceryItems).where(eq(groceryItems.id, id)).returning();
  return deleted ?? null;
};

/** Delete every bought item. Returns the deleted rows (possibly none). */
export const clearPurchasedGroceryItems = async () => {
  return db.delete(groceryItems).where(eq(groceryItems.purchased, true)).returning();
};
