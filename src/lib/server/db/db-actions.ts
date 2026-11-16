import { desc, eq } from "drizzle-orm";

import { db } from "./client";
import { groceryItems } from "./schema";

/**
 *
 * @returns {Promise<Array>} A promise that resolves to an array of grocery items, ordered by their updated_at timestamp in descending order.
 * @example
 * listGroceryItems().then(items => console.log(items));
 */
export const listGroceryItems = async () => {
  const rows = await db.select().from(groceryItems).orderBy(desc(groceryItems.updated_at));
  return rows;
};

/**
 *
 * @param item
 * @returns {Promise<any>} A promise that resolves to the result of the insert operation.
 * @example
 * createGroceryItem({ name: "Apple", quantity: 5 }).then(result => console.log(result));
 */
export const createGroceryItem = async (item: {
  name: string;
  category: string;
  quantity: number;
  priority: string;
}) => {
  const id = crypto.randomUUID();
  const { name, quantity, category, priority } = item;

  // we're using  .returning() to get the inserted row back
  // This allows us to immediately get the inserted row without needing a separate query.
  // e.g const insertedItem = await createGroceryItem({ name: "Apple", quantity: 5, category: "Fruit", priority: "High" });
  const result = await db
    .insert(groceryItems)
    .values({
      id: id,
      name: name,
      quantity: Math.max(1, quantity), // Ensure the quantity is at least 1
      purchased: false, // Default to not purchased
      priority: priority ?? "Normal", // Default priority
      category: category ?? "Other",
      updated_at: Date.now()
    })
    .returning();

  return result[0];
};

/**
 *
 * @param id
 * @param purchased
 * @returns {Promise<any>} A promise that resolves to the result of the update operation.
 * @example
 * setGroceryItemPurchased("some-id", true).then(result => console.log(result));
 *
 * @throws {Error} If the update operation fails.
 * @example
 * try {
 *   await setGroceryItemPurchased("some-id", true);
 * } catch (error) {
 *   console.error(error);
 * }
 *
 */
export const setGroceryItemPurchased = async (id: string, purchased: boolean) => {
  const result = await db
    .update(groceryItems)
    .set({
      purchased: purchased,
      updated_at: Date.now()
    })
    .where(eq(groceryItems.id, id))
    .returning();

  // Check if the update returned any rows, if not throw an error.
  if (!result[0]) {
    throw new Error(`Failed to update grocery item with id: ${id}`);
  }

  /// Check if the purchased status was correctly updated.
  if (result[0].purchased !== purchased) {
    throw new Error(`Failed to set purchased status for grocery item with id: ${id}`);
  }

  // If no rows were returned, it means the update did not affect any rows.
  if (!result.length) return null;

  return result[0];
};

/**
 *
 * @param id
 * @param quantity
 * @returns {Promise<any>} A promise that resolves to the result of the update operation.
 * @example
 * setGroceryItemQuantity("some-id", 5).then(result => console.log(result));
 */
export const setGroceryItemQuantity = async (id: string, quantity: number) => {
  const result = await db
    .update(groceryItems)
    .set({
      quantity: Math.max(1, Math.floor(quantity)), // Ensure the quantity is at least 1 and an integer
      updated_at: Date.now()
    })
    .where(eq(groceryItems.id, id))
    .returning(); // Return the updated rows after the update operation

  // Check if the update returned any rows, if not throw an error.
  if (!result[0]) {
    throw new Error(`Failed to update grocery item with id: ${id}`);
  }

  /// Check if the purchased status was correctly updated.
  if (result[0].quantity !== Math.max(1, Math.floor(quantity))) {
    throw new Error(`Failed to set quantity for grocery item with id: ${id}`);
  }

  // If no rows were returned, it means the update did not affect any rows.
  if (!result.length) return null;

  return result[0];
};

/**
 *
 * @param id The ID of the grocery item to delete.
 * @returns {Promise<any>} A promise that resolves to the result of the delete operation.
 * @example
 * deleteGroceryItem("some-id").then(result => console.log(result));
 */
export const deleteGroceryItem = async (id: string) => {
  const result = await db.delete(groceryItems).where(eq(groceryItems.id, id)).returning();

  // Check if the delete returned any rows, if not throw an error.
  if (!result[0]) {
    throw new Error(`Failed to delete grocery item with id: ${id}`);
  }

  // If no rows were returned, it means the delete did not affect any rows.
  if (!result.length) return null;

  return result[0];
};

/**
 * Clears all purchased grocery items from the database.
 * @returns {Promise<any>} A promise that resolves to the result of the delete operation.
 * @example
 * clearPurchasedGroceryItems().then(result => console.log(result));
 */
export const clearPurchasedGroceryItems = async () => {
  // Delete all grocery items that have been marked as purchased.
  const result = await db.delete(groceryItems).where(eq(groceryItems.purchased, true)).returning();

  // Check if the delete returned any rows, if not throw an error.
  if (!result[0]) {
    throw new Error(`Failed to clear purchased grocery items`);
  }

  // If no rows were returned, it means the delete did not affect any rows.
  if (!result.length) return null;

  return result[0];
};
