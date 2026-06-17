import { NextRequest, NextResponse } from "next/server";
import { requireUser } from "@/lib/session";
import { createSale, listSales } from "@/lib/sales";
import { ForbiddenError } from "@/lib/access-control";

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
    const sales = await listSales(user, branchId);
    return NextResponse.json({ sales });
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
    const result = await createSale(user, {
      phoneId: body.phoneId,
      branchId,
      paymentType: body.paymentType,
      finalPrice: Number(body.finalPrice),
      customer: body.customer
        ? {
            fullName: body.customer.fullName,
            phoneNumber: body.customer.phoneNumber,
            totalAmount: Number(body.customer.totalAmount),
            paidAmount: Number(body.customer.paidAmount ?? 0),
            dueDate: body.customer.dueDate,
            paymentPlan: body.customer.paymentPlan,
          }
        : undefined,
    });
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
