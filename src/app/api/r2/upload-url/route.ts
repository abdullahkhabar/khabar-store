
import { NextRequest, NextResponse } from "next/server";
import { verifyR2Admin } from "@/lib/r2-auth";
import { createR2UploadUrl } from "@/lib/r2";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const APK_CONTENT_TYPE =
  "application/vnd.android.package-archive";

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

    const slug = String(body.slug || "");
    const fileName = String(body.fileName || "");
    const fileSize = Number(body.fileSize || 0);

    if (!/^[a-z0-9-]{1,100}$/.test(slug)) {
      return NextResponse.json(
        { error: "Invalid application slug." },
        { status: 400 }
      );
    }

    if (
      !fileName.toLowerCase().endsWith(".apk") ||
      fileName.length > 200
    ) {
      return NextResponse.json(
        { error: "Only APK files are accepted." },
        { status: 400 }
      );
    }

    const maxSize =
      Number(process.env.NEXT_PUBLIC_MAX_APK_SIZE_MB || 500) *
      1024 *
      1024;

    if (
      !Number.isFinite(fileSize) ||
      fileSize <= 0 ||
      fileSize > maxSize
    ) {
      return NextResponse.json(
        { error: "APK file size is invalid or exceeds the limit." },
        { status: 400 }
      );
    }

    const safeName = fileName.replace(/[^a-zA-Z0-9._-]/g, "-");
    const key = `${slug}/${Date.now()}-${safeName}`;

    const uploadUrl = await createR2UploadUrl(
      key,
      APK_CONTENT_TYPE
    );

    return NextResponse.json({
      uploadUrl,
      key,
    });
  } catch (error) {
    console.error("R2 upload URL error:", error);

    return NextResponse.json(
      { error: "Could not prepare the APK upload." },
      { status: 500 }
    );
  }
}
