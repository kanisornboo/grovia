import {
  MAX_NAME_LENGTH,
  MAX_QUANTITY,
  MIN_QUANTITY,
  isGroceryCategory,
  isGroceryPriority
} from "@/lib/grocery-constants";
import { createGroceryItem, listGroceryItems } from "@/lib/server/db/db-actions";

import { authorizeFamilyMember } from "@/lib/server/auth";

const errorMessage = (error: unknown) => (error instanceof Error ? error.message : String(error));

/** GET /api/items — every item on the family list */
export async function GET(request: Request) {
  const auth = await authorizeFamilyMember(request);
  if ("response" in auth) return auth.response;

  try {
    const items = await listGroceryItems();
    return Response.json({ items });
  } catch (error) {
    console.error(error);
    return Response.json(
      { error: `Failed to list grocery items: ${errorMessage(error)}` },
      { status: 500 }
    );
  }
}

/** POST /api/items — add an item; records who added it */
export async function POST(request: Request) {
  const auth = await authorizeFamilyMember(request);
  if ("response" in auth) return auth.response;

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Request body must be JSON" }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const { quantity, category, priority } = body;

  if (!name || name.length > MAX_NAME_LENGTH) {
    return Response.json(
      { error: `Name is required (max ${MAX_NAME_LENGTH} characters)` },
      { status: 400 }
    );
  }
  if (
    typeof quantity !== "number" ||
    !Number.isInteger(quantity) ||
    quantity < MIN_QUANTITY ||
    quantity > MAX_QUANTITY
  ) {
    return Response.json(
      { error: `Quantity must be a whole number from ${MIN_QUANTITY} to ${MAX_QUANTITY}` },
      { status: 400 }
    );
  }
  if (!isGroceryCategory(category)) {
    return Response.json({ error: "Unknown category" }, { status: 400 });
  }
  if (!isGroceryPriority(priority)) {
    return Response.json({ error: "Unknown priority" }, { status: 400 });
  }

  try {
    const item = await createGroceryItem({
      name,
      quantity,
      category,
      priority,
      addedBy: auth.member.name
    });
    return Response.json({ item }, { status: 201 });
  } catch (error) {
    console.error(error);
    return Response.json(
      { error: `Failed to create grocery item: ${errorMessage(error)}` },
      { status: 500 }
    );
  }
}
