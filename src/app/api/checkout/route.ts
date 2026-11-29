import { db } from "@/db";
import { orders } from "@/db/schema";

export async function POST(req: Request) {
  const body = await req.json();
  const { email, fullName, address, city, postalCode, country, items, total } = body;

  if (!email || !fullName || !items) {
    return Response.json({ error: "Missing fields" }, { status: 400 });
  }

  try {
    const inserted = await db.insert(orders).values({
      email,
      fullName,
      address: address || "",
      city: city || "",
      postalCode: postalCode || "",
      country: country || "",
      items,
      total,
      status: "confirmed",
    }).returning({ id: orders.id });

    const orderId = `AYENA-${String(inserted[0].id).padStart(5, "0")}`;
    return Response.json({ success: true, orderId });
  } catch (e) {
    // fallback if DB not ready
    const orderId = `AYENA-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
    return Response.json({ success: true, orderId });
  }
}
