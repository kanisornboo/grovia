import {
  deleteGroceryItem,
  setGroceryItemPurchased,
  updateGroceryItemQuantity
} from "@/lib/server/db/db-actions";

/**
 *
 * @param _request The HTTP request object.
 * @param param1 The route parameters containing the ID of the grocery item to delete.
 * @returns A JSON response containing the deleted item ID or an error message if the operation fails.
 */
export async function DELETE(_request: Request, { id }: { id: string }) {
  try {
    await deleteGroceryItem(id);
    return Response.json({ id }); // Return the deleted item ID as JSON response
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return new Response(JSON.stringify({ error: `Failed to delete grocery item: ${message}` }), {
      status: 500
    });
  }
}

/**
 *
 * @param request The HTTP request object containing the update data.
 * @param param1 The route parameters containing the ID of the grocery item to update.
 * @returns A JSON response containing the updated item or an error message if the operation fails.
 */
export async function PATCH(request: Request, { id }: { id: string }) {
  try {
    // Parse the request body as JSON
    // Extract the JSON body from the request
    const body = await request.json();

    // Determine whether to update the quantity or set the purchased status based on the request body
    // If the request body contains a quantity, update the quantity
    // Otherwise, set the purchased status based on the request body
    // Update the item based on the request body
    // e.g { "quantity": 5 } or { "purchased": true }
    const item = body.quantity
      ? await updateGroceryItemQuantity(id, body.quantity)
      : await setGroceryItemPurchased(id, body.purchased ?? true);

    // If the item was not found, return a 404 response
    if (!item) {
      return new Response(JSON.stringify({ error: `Grocery item not found` }), {
        status: 404
      });
    }

    return Response.json({ item });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return new Response(JSON.stringify({ error: `Failed to update grocery item: ${message}` }), {
      status: 500
    });
  }
}
