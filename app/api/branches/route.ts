import { NextRequest, NextResponse } from "next/server";
import { requireUser } from "@/lib/session";
import { listBranches, createBranch } from "@/lib/branches";
import { ForbiddenError } from "@/lib/access-control";

export async function GET() {
  const user = await requireUser();
  const branches = await listBranches(user);
  return NextResponse.json({ branches });
}

export async function POST(request: NextRequest) {
  const user = await requireUser();
  const body = await request.json();

  try {
    const branch = await createBranch(user, {
      name: body.name,
      address: body.address,
      phoneNumber: body.phoneNumber,
    });
    return NextResponse.json({ branch }, { status: 201 });
  } catch (error) {
    if (error instanceof ForbiddenError) {
      return NextResponse.json({ error: error.message }, { status: 403 });
    }
    throw error;
  }
}
