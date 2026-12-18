
import { NextResponse } from "next/server";
import { getSupabase, supabaseConfigured } from "@/lib/supabase";
import { getAppBySlug } from "@/lib/data";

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

    const supabase = getSupabase();

    // Generate a fresh signed URL valid for one hour.
    const { data, error } = await supabase.storage
      .from("apks")
      .createSignedUrl(app.apk_path, 3600);

    if (error || !data?.signedUrl) {
      console.error("Download link error:", error);

      return NextResponse.json(
        { error: "Could not prepare download. Please try again." },
        { status: 500, headers: noCacheHeaders }
      );
    }

    // Record the download.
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

    // Redirect to the newly generated signed URL.
    return NextResponse.redirect(data.signedUrl, {
      headers: noCacheHeaders,
    });
  } catch (error) {
    console.error("Download route error:", error);

    return NextResponse.json(
      { error: "An unexpected error occurred while preparing the download." },
      { status: 500, headers: noCacheHeaders }
    );
  }
}
