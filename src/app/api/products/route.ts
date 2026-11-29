import { db } from "@/db";
import { products } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const rows = await db.select().from(products);
    return Response.json(rows);
  } catch (e) {
    return Response.json([]);
  }
}
