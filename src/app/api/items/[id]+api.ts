import { MAX_QUANTITY, MIN_QUANTITY } from "@/lib/grocery-constants";
import {
  deleteGroceryItem,
  setGroceryItemPurchased,
  setGroceryItemQuantity
} from "@/lib/server/db/db-actions";

import { authorizeFamilyMember } from "@/lib/server/auth";

const errorMessage = (error: unknown) => (error instanceof Error ? error.message : String(error));
const notFound = () => Response.json({ error: "Grocery item not found" }, { status: 404 });

/** DELETE /api/items/:id */
export async function DELETE(request: Request, { id }: { id: string }) {
  const auth = await authorizeFamilyMember(request);
  if ("response" in auth) return auth.response;

  try {
    const deleted = await deleteGroceryItem(id);
    if (!deleted) return notFound();
    return Response.json({ id });
  } catch (error) {
    console.error(error);
    return Response.json(
      { error: `Failed to delete grocery item: ${errorMessage(error)}` },
      { status: 500 }
    );
  }
}

/**
 * PATCH /api/items/:id
 * Body is either { "quantity": 3 } or { "purchased": true }.
 * Marking an item bought records who bought it.
 */
export async function PATCH(request: Request, { id }: { id: string }) {
  const auth = await authorizeFamilyMember(request);
  if ("response" in auth) return auth.response;

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Request body must be JSON" }, { status: 400 });
  }

  try {
    if ("quantity" in body) {
      const { quantity } = body;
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
      const item = await setGroceryItemQuantity(id, quantity);
      return item ? Response.json({ item }) : notFound();
    }

    if (typeof body.purchased === "boolean") {
      const item = await setGroceryItemPurchased(id, body.purchased, auth.member.name);
      return item ? Response.json({ item }) : notFound();
    }

    return Response.json(
      { error: 'Send either { "quantity": number } or { "purchased": boolean }' },
      { status: 400 }
    );
  } catch (error) {
    console.error(error);
    return Response.json(
      { error: `Failed to update grocery item: ${errorMessage(error)}` },
      { status: 500 }
    );
  }
}
