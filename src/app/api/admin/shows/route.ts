import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { createShow, getShows, parseShowInput } from "@/lib/shows";

export async function GET() {
  const shows = await getShows();
  return NextResponse.json({ shows });
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const input = parseShowInput(body);
  if ("error" in input) {
    return NextResponse.json({ error: input.error }, { status: 400 });
  }

  const show = await createShow(input);
  revalidatePath("/");
  return NextResponse.json({ show }, { status: 201 });
}
