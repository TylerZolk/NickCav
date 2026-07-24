import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { deleteShow, parseShowInput, updateShow } from "@/lib/shows";

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json().catch(() => null);
  const input = parseShowInput(body);
  if ("error" in input) {
    return NextResponse.json({ error: input.error }, { status: 400 });
  }

  const show = await updateShow(id, input);
  revalidatePath("/");
  return NextResponse.json({ show });
}

export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await deleteShow(id);
  revalidatePath("/");
  return NextResponse.json({ ok: true });
}
