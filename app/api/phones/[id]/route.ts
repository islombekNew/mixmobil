import { NextRequest, NextResponse } from "next/server";
import { requireUser } from "@/lib/session";
import { updatePhone, deletePhone } from "@/lib/phones";
import { ForbiddenError } from "@/lib/access-control";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await requireUser();
  const { id } = await params;
  const body = await request.json();

  try {
    const phone = await updatePhone(user, id, {
      model: body.model,
      brand: body.brand,
      color: body.color,
      storageGB: body.storageGB !== undefined ? Number(body.storageGB) : undefined,
      condition: body.condition,
      costPrice: body.costPrice !== undefined ? Number(body.costPrice) : undefined,
      salePrice: body.salePrice !== undefined ? Number(body.salePrice) : undefined,
    });
    return NextResponse.json({ phone });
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

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await requireUser();
  const { id } = await params;

  try {
    await deletePhone(user, id);
    return NextResponse.json({ success: true });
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
