import { NextResponse } from "next/server";
import sql from "@/lib/db";

export async function POST(req: Request) {
  try {
    const { id, name, email } = await req.json();

    await sql`
      INSERT INTO users (id, name, email)
      VALUES (${id}, ${name}, ${email})
      ON CONFLICT (email) DO NOTHING;
    `;

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message });
  }
}
