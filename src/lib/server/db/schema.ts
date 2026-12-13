import { bigint, boolean, integer, pgTable, text } from "drizzle-orm/pg-core";

export const groceryItems = pgTable("grocery_items", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  category: text("category").notNull(),
  quantity: integer("quantity").notNull().default(1),
  purchased: boolean("purchased").notNull().default(false),
  priority: text("priority").notNull().default("medium"),
  // Display name of the family member who added / bought the item.
  // Nullable so rows created before these columns existed stay valid.
  addedBy: text("added_by"),
  purchasedBy: text("purchased_by"),
  updated_at: bigint("updated_at", {
    mode: "number"
  }).notNull()
});
