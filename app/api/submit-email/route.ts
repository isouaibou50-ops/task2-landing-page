import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { email } = await req.json();
  console.log("Received email:", email);
  // TODO: save email to DB/Supabase
  return NextResponse.json({ success: true });
}
