import { clearPurchasedGroceryItems } from "@/lib/server/db/db-actions";

/**
 * Clears all purchased grocery items from the database.
 * @returns A JSON response containing the cleared grocery items or an error message if the operation fails.
 *
 */
export async function POST() {
  try {
    const items = await clearPurchasedGroceryItems();
    return Response.json({ items }); // Return the cleared items as JSON response
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return new Response(
      JSON.stringify({ error: `Failed to clear purchased grocery items: ${message}` }),
      {
        status: 500
      }
    );
  }
}
