import { NextRequest, NextResponse } from "next/server";
import { requireUser } from "@/lib/session";
import { addDebtPayment } from "@/lib/customers";
import { ForbiddenError } from "@/lib/access-control";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await requireUser();
  const { id } = await params;
  const body = await request.json();

  try {
    const result = await addDebtPayment(
      user,
      id,
      Number(body.amount),
      body.note
    );
    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    if (error instanceof ForbiddenError) {
      return NextResponse.json({ error: error.message }, { status: 403 });
    }
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    throw error;
  }
}
