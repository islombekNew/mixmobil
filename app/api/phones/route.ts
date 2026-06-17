import { NextRequest, NextResponse } from "next/server";
import { requireUser } from "@/lib/session";
import { listPhones, createPhone } from "@/lib/phones";
import { ForbiddenError } from "@/lib/access-control";
import type { PhoneCondition, PhoneStatus } from "@prisma/client";

export async function GET(request: NextRequest) {
  const user = await requireUser();
  const { searchParams } = new URL(request.url);

  const branchId = searchParams.get("branchId") ?? user.branchId;
  if (!branchId) {
    return NextResponse.json(
      { error: "branchId ko'rsatilishi kerak" },
      { status: 400 }
    );
  }

  try {
    const phones = await listPhones(user, branchId, {
      search: searchParams.get("search") ?? undefined,
      brand: searchParams.get("brand") ?? undefined,
      condition: (searchParams.get("condition") as PhoneCondition) ?? undefined,
      status: (searchParams.get("status") as PhoneStatus) ?? undefined,
      minPrice: searchParams.get("minPrice")
        ? Number(searchParams.get("minPrice"))
        : undefined,
      maxPrice: searchParams.get("maxPrice")
        ? Number(searchParams.get("maxPrice"))
        : undefined,
    });
    return NextResponse.json({ phones });
  } catch (error) {
    if (error instanceof ForbiddenError) {
      return NextResponse.json({ error: error.message }, { status: 403 });
    }
    throw error;
  }
}

export async function POST(request: NextRequest) {
  const user = await requireUser();
  const body = await request.json();

  const branchId = body.branchId ?? user.branchId;
  if (!branchId) {
    return NextResponse.json(
      { error: "branchId ko'rsatilishi kerak" },
      { status: 400 }
    );
  }

  try {
    const phone = await createPhone(user, {
      model: body.model,
      brand: body.brand,
      color: body.color,
      storageGB: Number(body.storageGB),
      imei: body.imei,
      condition: body.condition,
      costPrice: Number(body.costPrice),
      salePrice: Number(body.salePrice),
      branchId,
    });
    return NextResponse.json({ phone }, { status: 201 });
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
