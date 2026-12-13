import { authorizeFamilyMember } from "@/lib/server/auth";
import { clearPurchasedGroceryItems } from "@/lib/server/db/db-actions";

/** POST /api/items/clear-purchased — delete every bought item */
export async function POST(request: Request) {
  const auth = await authorizeFamilyMember(request);
  if ("response" in auth) return auth.response;

  try {
    const items = await clearPurchasedGroceryItems();
    return Response.json({ items });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(error);
    return Response.json(
      { error: `Failed to clear purchased grocery items: ${message}` },
      { status: 500 }
    );
  }
}
