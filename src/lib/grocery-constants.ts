/**
 * The allowed grocery categories and priorities.
 * Shared by the app (types, UI) and the API (input validation).
 */
export const GROCERY_CATEGORIES = ["Produce", "Dairy", "Bakery", "Pantry", "Snacks"] as const;
export const GROCERY_PRIORITIES = ["low", "medium", "high"] as const;

export type GroceryCategory = (typeof GROCERY_CATEGORIES)[number];
export type GroceryPriority = (typeof GROCERY_PRIORITIES)[number];

export const isGroceryCategory = (value: unknown): value is GroceryCategory =>
  typeof value === "string" && (GROCERY_CATEGORIES as readonly string[]).includes(value);

export const isGroceryPriority = (value: unknown): value is GroceryPriority =>
  typeof value === "string" && (GROCERY_PRIORITIES as readonly string[]).includes(value);

export const MIN_QUANTITY = 1;
export const MAX_QUANTITY = 99;
export const MAX_NAME_LENGTH = 100;
