import { createGroceryItem, listGroceryItems } from "@/lib/server/db/db-actions";

export async function GET() {
  try {
    const items = await listGroceryItems();
    return Response.json({ items });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return new Response(JSON.stringify({ error: `Failed to list grocery items: ${message}` }), {
      status: 500
    });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, quantity, category, priority } = body;

    if (!name || !quantity || !category || !priority) {
      return new Response(JSON.stringify({ error: "Missing required fields" }), {
        status: 400
      });
    }

    const item = await createGroceryItem({ name, quantity, category, priority });
    return Response.json({ item }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return new Response(JSON.stringify({ error: `Failed to create grocery item: ${message}` }), {
      status: 500
    });
  }
}
