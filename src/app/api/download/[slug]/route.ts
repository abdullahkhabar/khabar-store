
import { NextResponse } from "next/server";
import { getSupabase, supabaseConfigured } from "@/lib/supabase";
import { getAppBySlug } from "@/lib/data";
import { createR2DownloadUrl } from "@/lib/r2";

// Always generate a fresh download URL.
export const dynamic = "force-dynamic";
export const revalidate = 0;

const noCacheHeaders = {
  "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
  Pragma: "no-cache",
  Expires: "0",
};

export async function GET(
  _: Request,
  { params }: { params: { slug: string } }
) {
  try {
    if (!supabaseConfigured()) {
      return NextResponse.json(
        { error: "Downloads are unavailable until Supabase is configured." },
        { status: 503, headers: noCacheHeaders }
      );
    }

    const app = await getAppBySlug(params.slug);

    if (!app || !app.published || !app.apk_path) {
      return NextResponse.json(
        { error: "Application not found or not available." },
        { status: 404, headers: noCacheHeaders }
      );
    }

    let downloadUrl: string;

    // New APK files stored in Cloudflare R2.
    if (app.apk_path.startsWith("r2:")) {
      const r2Key = app.apk_path.slice(3);

      if (!r2Key) {
        throw new Error("Invalid R2 file path.");
      }

      downloadUrl = await createR2DownloadUrl(r2Key);
    } else {
      // Legacy APK files stored in Supabase Storage.
      const supabase = getSupabase();

      const { data, error } = await supabase.storage
        .from("apks")
        .createSignedUrl(app.apk_path, 3600);

      if (error || !data?.signedUrl) {
        console.error("Supabase download link error:", error);
        throw new Error("Could not create Supabase download URL.");
      }

      downloadUrl = data.signedUrl;
    }

    // Record the download. Tracking errors must not block downloads.
    const supabase = getSupabase();

    const { error: downloadError } = await supabase
      .from("downloads")
      .insert({ app_id: app.id });

    if (downloadError) {
      console.error("Download tracking error:", downloadError);
    }

    // Update download count.
    const { error: updateError } = await supabase
      .from("apps")
      .update({ downloads: (app.downloads || 0) + 1 })
      .eq("id", app.id);

    if (updateError) {
      console.error("Download count update error:", updateError);
    }

    // Redirect to the signed download URL.
    return NextResponse.redirect(downloadUrl, {
      headers: noCacheHeaders,
    });

  } catch (error) {
    console.error("Download route error:", error);

    return NextResponse.json(
      { error: "Could not prepare download. Please try again." },
      { status: 500, headers: noCacheHeaders }
    );
  }
}
