
import { NextRequest, NextResponse } from "next/server";
import { verifyR2Admin } from "@/lib/r2-auth";
import { deleteR2File } from "@/lib/r2";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const admin = await verifyR2Admin(request);

    if (!admin) {
      return NextResponse.json(
        { error: "Unauthorized admin access." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const key = String(body.key || "");

    if (
      !/^[a-z0-9-]{1,100}\/[0-9]+-[a-zA-Z0-9._-]+\.apk$/.test(key)
    ) {
      return NextResponse.json(
        { error: "Invalid APK object key." },
        { status: 400 }
      );
    }

    await deleteR2File(key);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("R2 delete error:", error);

    return NextResponse.json(
      { error: "Could not delete the APK file." },
      { status: 500 }
    );
  }
}
