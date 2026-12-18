
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  getSupabase,
  supabaseConfigured,
} from "@/lib/supabase";
import type { StoreApp } from "@/lib/types";
import { useLanguage } from "@/components/LanguageProvider";
import {
  UploadCloud, LogIn, PlusCircle, ShieldCheck, Search, Pencil,
  Trash2, Eye, EyeOff, RefreshCw, X, Gamepad2, Smartphone,
  CheckCircle2, AlertCircle, ImagePlus, Images, MonitorPlay,
} from "lucide-react";

type FormData = {
  name: string;
  slug: string;
  kind: "game" | "app";
  category: string;
  developer: string;
  version: string;
  size_label: string;
  min_android: string;
  description: string;
};

const emptyForm: FormData = {
  name: "",
  slug: "",
  kind: "game",
  category: "Action",
  developer: "Khabar Studio",
  version: "1.0.0",
  size_label: "",
  min_android: "Android 8.0+",
  description: "",
};

const inputClass =
  "w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition focus:border-blue-500";

const MAX_SCREENSHOTS = 10;

function makeSlug(value: string) {
  return value.trim().toLowerCase()
    .replace(/[^a-z0-9-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function safeFileName(value: string) {
  return value.replace(/[^a-zA-Z0-9._-]/g, "-");
}

function getStoragePathFromPublicUrl(
  publicUrl: string,
  bucket: string
): string | null {
  try {
    const url = new URL(publicUrl);
    const marker = `/storage/v1/object/public/${bucket}/`;
    const index = url.pathname.indexOf(marker);
    if (index === -1) return null;
    return decodeURIComponent(url.pathname.slice(index + marker.length));
  } catch {
    return null;
  }
}

/* =========================
   CLOUDFLARE R2 HELPERS
========================= */

async function getAdminAccessToken() {
  const { data, error } = await getSupabase().auth.getSession();

  if (error || !data.session?.access_token) {
    throw new Error(
      "Your admin session has expired. Please sign in again."
    );
  }

  return data.session.access_token;
}

async function uploadApkToR2(file: File, slug: string) {
  const token = await getAdminAccessToken();

  const response = await fetch("/api/r2/upload-url", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      slug,
      fileName: file.name,
      fileSize: file.size,
    }),
  });

  const result = await response.json();

  if (!response.ok || !result.uploadUrl || !result.key) {
    throw new Error(
      result.error || "Could not prepare APK upload."
    );
  }

  const uploadResponse = await fetch(result.uploadUrl, {
    method: "PUT",
    headers: {
      "Content-Type": "application/vnd.android.package-archive",
    },
    body: file,
  });

  if (!uploadResponse.ok) {
    throw new Error(
      `Cloudflare R2 upload failed (${uploadResponse.status}). Check R2 CORS settings.`
    );
  }

  return result.key as string;
}

async function deleteApkFromR2(key: string) {
  const token = await getAdminAccessToken();

  const response = await fetch("/api/r2/delete", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ key }),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.error || "Could not delete APK from R2."
    );
  }
}

export default function AdminPanel() {
  const { lang } = useLanguage();
  const ar = lang === "ar";
  const tr = (en: string, arText: string) => ar ? arText : en;

  const configured = supabaseConfigured();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [logged, setLogged] = useState(false);
  const [apps, setApps] = useState<StoreApp[]>([]);
  const [form, setForm] = useState<FormData>(emptyForm);
  const [apk, setApk] = useState<File | null>(null);
  const [icon, setIcon] = useState<File | null>(null);

  const [currentScreenshots, setCurrentScreenshots] = useState<string[]>([]);
  const [screenshotFiles, setScreenshotFiles] = useState<File[]>([]);
  const [screenshotPreviews, setScreenshotPreviews] = useState<string[]>([]);

  const [editing, setEditing] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">("success");
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(false);

  const localIconPreview = useMemo(() => {
    if (!icon) return null;
    return URL.createObjectURL(icon);
  }, [icon]);

  useEffect(() => {
    return () => {
      if (localIconPreview) URL.revokeObjectURL(localIconPreview);
    };
  }, [localIconPreview]);

  const previewScreenshots = useMemo(
    () => [...currentScreenshots, ...screenshotPreviews],
    [currentScreenshots, screenshotPreviews]
  );

  const editingApp = useMemo(
    () => apps.find((item) => item.id === editing),
    [apps, editing]
  );

  const previewIcon = localIconPreview || editingApp?.icon_url || null;

  const previewSize =
    form.size_label ||
    (apk
      ? `${(apk.size / 1024 / 1024).toFixed(1)} MB`
      : editingApp?.size_label || tr("Not specified", "غير محدد"));

  function notify(text: string, type: "success" | "error" = "success") {
    setMessage(text);
    setMessageType(type);
  }

  async function loadApps() {
    if (!configured) return;
    setLoading(true);

    try {
      const { data, error } = await getSupabase()
        .from("apps")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;

      setApps((data || []) as StoreApp[]);
    } catch (error: any) {
      notify(
        error.message || tr("Could not load applications.", "تعذر تحميل التطبيقات."),
        "error"
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!configured) return;

    const sb = getSupabase();
    let active = true;

    async function checkSession() {
      const { data, error } = await sb.auth.getSession();

      if (!active) return;
      if (error || !data.session) return;

      const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL;
      const sessionEmail = data.session.user.email?.toLowerCase();

      if (adminEmail && sessionEmail !== adminEmail.toLowerCase()) {
        await sb.auth.signOut();
        if (active) setLogged(false);
        return;
      }

      setLogged(true);
      await loadApps();
    }

    checkSession();

    const {
      data: { subscription },
    } = sb.auth.onAuthStateChange((_event, session) => {
      if (!active) return;

      const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL;
      const sessionEmail = session?.user.email?.toLowerCase();

      if (session && adminEmail && sessionEmail !== adminEmail.toLowerCase()) {
        setLogged(false);
        setApps([]);
        void sb.auth.signOut();
        return;
      }

      setLogged(Boolean(session));

      if (session) void loadApps();
      else setApps([]);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [configured]);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("");

    try {
      if (!configured) {
        throw new Error(tr("Configure Supabase first.", "قم بإعداد Supabase أولاً."));
      }

      const sb = getSupabase();

      const { data, error } = await sb.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (error) throw error;

      const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL;

      if (
        adminEmail &&
        data.user?.email?.toLowerCase() !== adminEmail.toLowerCase()
      ) {
        await sb.auth.signOut();

        throw new Error(
          tr(
            "This account is not the configured admin.",
            "هذا الحساب ليس حساب المدير المحدد."
          )
        );
      }

      setLogged(true);
      setPassword("");

      notify(
        tr(
          "Welcome back! Admin access granted.",
          "مرحباً بعودتك! تم تسجيل دخول المدير."
        )
      );

      await loadApps();
    } catch (error: any) {
      notify(
        error.message || tr("Login failed.", "فشل تسجيل الدخول."),
        "error"
      );
    } finally {
      setBusy(false);
    }
  }

  async function logout() {
    try {
      await getSupabase().auth.signOut();

      setLogged(false);
      setApps([]);
      setPassword("");

      notify(tr("You have signed out.", "تم تسجيل خروجك."));
    } catch (error: any) {
      notify(
        error.message || tr("Could not sign out.", "تعذر تسجيل الخروج."),
        "error"
      );
    }
  }

  function updateField<K extends keyof FormData>(
    key: K,
    value: FormData[K]
  ) {
    setForm((old) => ({ ...old, [key]: value }));
  }

  function resetScreenshotSelection() {
    setCurrentScreenshots([]);
    setScreenshotFiles([]);
    setScreenshotPreviews([]);
  }

  function startNew() {
    setEditing(null);
    setForm(emptyForm);
    setApk(null);
    setIcon(null);
    resetScreenshotSelection();
    setShowPreview(false);
    setShowForm(true);
    setMessage("");
  }

  function startEdit(app: StoreApp) {
    setEditing(app.id);

    setForm({
      name: app.name || "",
      slug: app.slug || "",
      kind: app.kind || "game",
      category: app.category || "",
      developer: app.developer || "",
      version: app.version || "",
      size_label: app.size_label || "",
      min_android: app.min_android || "",
      description: app.description || "",
    });

    setApk(null);
    setIcon(null);
    setCurrentScreenshots(app.screenshots || []);
    setScreenshotFiles([]);
    setScreenshotPreviews([]);
    setShowPreview(false);
    setShowForm(true);
    setMessage("");
  }

  function closeForm() {
    setShowPreview(false);
    setShowForm(false);
    setEditing(null);
    setForm(emptyForm);
    setApk(null);
    setIcon(null);
    resetScreenshotSelection();
  }

  async function handleScreenshotFiles(files: FileList | null) {
    if (!files) return;

    const selected = Array.from(files);
    const valid = selected.filter((file) => file.type.startsWith("image/"));

    if (valid.length !== selected.length) {
      notify(
        tr("Please select image files only.", "اختر ملفات صور فقط."),
        "error"
      );
    }

    const available =
      MAX_SCREENSHOTS - currentScreenshots.length - screenshotFiles.length;

    if (available <= 0) {
      notify(
        tr("Maximum 10 screenshots allowed.", "الحد الأقصى 10 صور."),
        "error"
      );
      return;
    }

    const accepted = valid.slice(0, available);

    if (accepted.length < valid.length) {
      notify(
        tr("Only 10 screenshots are allowed.", "مسموح بحد أقصى 10 صور فقط."),
        "error"
      );
    }

    if (accepted.length === 0) return;

    try {
      const previews = await Promise.all(
        accepted.map(
          (file) =>
            new Promise<string>((resolve, reject) => {
              const reader = new FileReader();

              reader.onload = () => resolve(String(reader.result));
              reader.onerror = () =>
                reject(new Error("Could not preview image."));

              reader.readAsDataURL(file);
            })
        )
      );

      setScreenshotFiles((old) => [...old, ...accepted]);
      setScreenshotPreviews((old) => [...old, ...previews]);
    } catch {
      notify(
        tr(
          "Could not preview selected images.",
          "تعذرت معاينة الصور المحددة."
        ),
        "error"
      );
    }
  }

  function removeScreenshot(index: number) {
    setCurrentScreenshots((old) => old.filter((_, i) => i !== index));
  }

  function removeNewScreenshot(index: number) {
    setScreenshotFiles((old) => old.filter((_, i) => i !== index));
    setScreenshotPreviews((old) => old.filter((_, i) => i !== index));
  }

  async function saveApp(e: React.FormEvent) {
    e.preventDefault();

    if (busy) return;

    setBusy(true);
    setMessage("");

    let uploadedApkPath: string | null = null;
    let uploadedIconPath: string | null = null;
    const uploadedScreenshotPaths: string[] = [];

    try {
      if (!configured) {
        throw new Error(
          tr("Supabase is not configured.", "لم يتم إعداد Supabase.")
        );
      }

      const sb = getSupabase();

      const { data: authData, error: authError } =
        await sb.auth.getUser();

      if (authError) throw authError;

      if (!authData.user) {
        throw new Error(
          tr("Please sign in again.", "يرجى تسجيل الدخول مرة أخرى.")
        );
      }

      const adminEmail = process.env.NEXT_PUBLIC_ADMIN_EMAIL;

      if (
        !adminEmail ||
        authData.user.email?.toLowerCase() !== adminEmail.toLowerCase()
      ) {
        throw new Error(
          tr("Admin access could not be verified.", "تعذر التحقق من صلاحية المدير.")
        );
      }

      const safeSlug = makeSlug(form.slug);

      if (!form.name.trim()) {
        throw new Error(
          tr("Application name is required.", "اسم التطبيق مطلوب.")
        );
      }

      if (!safeSlug) {
        throw new Error(
          tr(
            "Enter a valid English URL slug.",
            "أدخل رابطاً مختصراً صالحاً باللغة الإنجليزية."
          )
        );
      }

      if (!editing && !apk) {
        throw new Error(
          tr("Choose an APK file.", "اختر ملف APK.")
        );
      }

      if (apk) {
        if (!apk.name.toLowerCase().endsWith(".apk")) {
          throw new Error(
            tr("Only APK files are accepted.", "يُسمح بملفات APK فقط.")
          );
        }

        const maxSize =
          Number(process.env.NEXT_PUBLIC_MAX_APK_SIZE_MB || 500) *
          1024 *
          1024;

        if (apk.size > maxSize) {
          throw new Error(
            tr(
              "The APK file exceeds the configured size limit.",
              "حجم ملف APK يتجاوز الحد المسموح."
            )
          );
        }
      }

      if (icon && !icon.type.startsWith("image/")) {
        throw new Error(
          tr(
            "Please select a valid icon image.",
            "اختر صورة صالحة للأيقونة."
          )
        );
      }

      if (
        apps.some(
          (item) => item.slug === safeSlug && item.id !== editing
        )
      ) {
        throw new Error(
          tr(
            "This URL slug is already used by another application.",
            "هذا الرابط المختصر مستخدم بالفعل."
          )
        );
      }

      if (
        currentScreenshots.length + screenshotFiles.length >
        MAX_SCREENSHOTS
      ) {
        throw new Error(
          tr(
            "Maximum 10 screenshots allowed.",
            "الحد الأقصى 10 صور."
          )
        );
      }

      const oldApp = editing
        ? apps.find((item) => item.id === editing)
        : undefined;

      if (editing && !oldApp) {
        throw new Error(
          tr(
            "The application you are editing no longer exists.",
            "التطبيق الذي تعدله لم يعد موجوداً."
          )
        );
      }

      let apkPath = oldApp?.apk_path || null;
      let iconUrl = oldApp?.icon_url || null;

      /* Upload APK to Cloudflare R2 */
      if (apk) {
        const key = await uploadApkToR2(apk, safeSlug);

        uploadedApkPath = `r2:${key}`;
        apkPath = `r2:${key}`;
      }

      /* Upload icon to Supabase */
      if (icon) {
        const path =
          `${safeSlug}/${Date.now()}-${safeFileName(icon.name)}`;

        const upload = await sb.storage
          .from("app-media")
          .upload(path, icon, {
            contentType: icon.type,
            upsert: false,
          });

        if (upload.error) throw upload.error;

        uploadedIconPath = path;

        iconUrl = sb.storage
          .from("app-media")
          .getPublicUrl(path).data.publicUrl;
      }

      /* Upload screenshots to Supabase */
      const newScreenshotUrls: string[] = [];

      for (const file of screenshotFiles) {
        const path =
          `${safeSlug}/screenshots/${Date.now()}-${Math.random()
            .toString(36)
            .slice(2)}-${safeFileName(file.name)}`;

        const upload = await sb.storage
          .from("app-media")
          .upload(path, file, {
            contentType: file.type,
            upsert: false,
          });

        if (upload.error) throw upload.error;

        uploadedScreenshotPaths.push(path);

        const publicUrl = sb.storage
          .from("app-media")
          .getPublicUrl(path).data.publicUrl;

        newScreenshotUrls.push(publicUrl);
      }

      const screenshots = [
        ...currentScreenshots,
        ...newScreenshotUrls,
      ];

      const row = {
        slug: safeSlug,
        name: form.name.trim(),
        kind: form.kind,
        category: form.category.trim(),
        developer: form.developer.trim(),
        version: form.version.trim(),
        size_label:
          form.size_label.trim() ||
          (apk
            ? `${(apk.size / 1024 / 1024).toFixed(1)} MB`
            : oldApp?.size_label || ""),
        min_android: form.min_android.trim(),
        description: form.description.trim(),
        apk_path: apkPath,
        icon_url: iconUrl,
        screenshots,
      };

      if (editing) {
        const { data: updatedRows, error } = await sb
          .from("apps")
          .update(row)
          .eq("id", editing)
          .select("id");

        if (error) throw error;

        if (!updatedRows || updatedRows.length === 0) {
          throw new Error(
            "No application was updated. Check Supabase permissions."
          );
        }

        /* Delete removed screenshots */
        const removedScreenshotPaths = (oldApp?.screenshots || [])
          .filter((url) => !currentScreenshots.includes(url))
          .map((url) =>
            getStoragePathFromPublicUrl(url, "app-media")
          )
          .filter((path): path is string => Boolean(path));

        if (removedScreenshotPaths.length > 0) {
          const cleanup = await sb.storage
            .from("app-media")
            .remove(removedScreenshotPaths);

          if (cleanup.error) {
            console.error(
              "Could not remove old screenshots:",
              cleanup.error
            );
          }
        }

        /* Delete previous APK from its original storage */
        if (apk && oldApp?.apk_path) {
          try {
            if (oldApp.apk_path.startsWith("r2:")) {
              await deleteApkFromR2(oldApp.apk_path.slice(3));
            } else {
              const cleanup = await sb.storage
                .from("apks")
                .remove([oldApp.apk_path]);

              if (cleanup.error) throw cleanup.error;
            }
          } catch (cleanupError) {
            console.error(
              "Could not remove old APK:",
              cleanupError
            );
          }
        }

        /* Delete previous icon */
        if (icon && oldApp?.icon_url) {
          const oldIconPath = getStoragePathFromPublicUrl(
            oldApp.icon_url,
            "app-media"
          );

          if (oldIconPath) {
            const cleanup = await sb.storage
              .from("app-media")
              .remove([oldIconPath]);

            if (cleanup.error) {
              console.error(
                "Could not remove old icon:",
                cleanup.error
              );
            }
          }
        }

        notify(
          tr(
            "Application updated successfully.",
            "تم تحديث التطبيق بنجاح."
          )
        );
      } else {
        const { error } = await sb.from("apps").insert({
          ...row,
          downloads: 0,
          featured: false,
          published: false,
        });

        if (error) throw error;

        notify(
          tr(
            "Application added successfully. It is currently unpublished.",
            "تمت إضافة التطبيق بنجاح، وهو غير منشور حالياً."
          )
        );
      }

      closeForm();
      await loadApps();
    } catch (error: any) {
      /* Clean up newly uploaded files if saving fails */
      try {
        if (configured) {
          const sb = getSupabase();

          if (uploadedApkPath) {
            if (uploadedApkPath.startsWith("r2:")) {
              await deleteApkFromR2(uploadedApkPath.slice(3));
            } else {
              await sb.storage
                .from("apks")
                .remove([uploadedApkPath]);
            }
          }

          if (uploadedIconPath) {
            await sb.storage
              .from("app-media")
              .remove([uploadedIconPath]);
          }

          if (uploadedScreenshotPaths.length > 0) {
            await sb.storage
              .from("app-media")
              .remove(uploadedScreenshotPaths);
          }
        }
      } catch (cleanupError) {
        console.error("Upload cleanup error:", cleanupError);
      }

      notify(
        error.message ||
          tr("Could not save application.", "تعذر حفظ التطبيق."),
        "error"
      );
    } finally {
      setBusy(false);
    }
  }

  async function togglePublished(app: StoreApp) {
    if (busy) return;

    const sb = getSupabase();
    setBusy(true);

    try {
      const { error } = await sb
        .from("apps")
        .update({ published: !app.published })
        .eq("id", app.id);

      if (error) throw error;

      setApps((old) =>
        old.map((item) =>
          item.id === app.id
            ? { ...item, published: !app.published }
            : item
        )
      );

      notify(
        app.published
          ? tr("Application unpublished.", "تم إلغاء نشر التطبيق.")
          : tr(
              "Application published successfully.",
              "تم نشر التطبيق بنجاح."
            )
      );
    } catch (error: any) {
      notify(
        error.message ||
          tr(
            "Could not change publishing status.",
            "تعذر تغيير حالة النشر."
          ),
        "error"
      );
    } finally {
      setBusy(false);
    }
  }

  async function deleteApp(app: StoreApp) {
    if (busy) return;

    const confirmed = window.confirm(
      tr(
        `Delete "${app.name}" permanently? This cannot be undone.`,
        `هل تريد حذف "${app.name}" نهائياً؟ لا يمكن التراجع عن هذا الإجراء.`
      )
    );

    if (!confirmed) return;

    setBusy(true);

    try {
      const sb = getSupabase();

      const { data: deletedRows, error } = await sb
        .from("apps")
        .delete()
        .eq("id", app.id)
        .select("id");

      if (error) throw error;

      if (!deletedRows || deletedRows.length === 0) {
        throw new Error(
          "No application was deleted. Check Supabase permissions."
        );
      }

      setApps((old) =>
        old.filter((item) => item.id !== app.id)
      );

      const cleanupErrors: string[] = [];

      /* Delete APK from R2 or old Supabase storage */
      if (app.apk_path) {
        try {
          if (app.apk_path.startsWith("r2:")) {
            await deleteApkFromR2(app.apk_path.slice(3));
          } else {
            const result = await sb.storage
              .from("apks")
              .remove([app.apk_path]);

            if (result.error) throw result.error;
          }
        } catch (error: any) {
          cleanupErrors.push(
            error.message || "APK cleanup failed."
          );
        }
      }

      /* Delete icon and screenshots from Supabase */
      const mediaPaths = [
        app.icon_url
          ? getStoragePathFromPublicUrl(
              app.icon_url,
              "app-media"
            )
          : null,
        ...(app.screenshots || []).map((url) =>
          getStoragePathFromPublicUrl(url, "app-media")
        ),
      ].filter((path): path is string => Boolean(path));

      if (mediaPaths.length > 0) {
        const result = await sb.storage
          .from("app-media")
          .remove([...new Set(mediaPaths)]);

        if (result.error) {
          cleanupErrors.push(result.error.message);
        }
      }

      if (cleanupErrors.length > 0) {
        console.error("Storage cleanup errors:", cleanupErrors);

        notify(
          tr(
            "Application deleted, but some storage files could not be removed. Check storage permissions.",
            "تم حذف التطبيق، لكن تعذر حذف بعض الملفات من التخزين. راجع صلاحيات التخزين."
          ),
          "error"
        );
      } else {
        notify(
          tr(
            "Application and its uploaded files deleted successfully.",
            "تم حذف التطبيق وملفاته بنجاح."
          )
        );
      }
    } catch (error: any) {
      notify(
        error.message ||
          tr(
            "Could not delete application.",
            "تعذر حذف التطبيق."
          ),
        "error"
      );
    } finally {
      setBusy(false);
    }
  }

  const filteredApps = useMemo(() => {
    return apps.filter((app) => {
      const term = search.toLowerCase();

      const matchesSearch =
        app.name.toLowerCase().includes(term) ||
        app.category?.toLowerCase().includes(term) ||
        app.developer?.toLowerCase().includes(term);

      const matchesFilter =
        filter === "all" ||
        (filter === "games" && app.kind === "game") ||
        (filter === "apps" && app.kind === "app") ||
        (filter === "published" && app.published) ||
        (filter === "unpublished" && !app.published);

      return matchesSearch && matchesFilter;
    });
  }, [apps, search, filter]);

  const gamesCount = apps.filter(
    (app) => app.kind === "game"
  ).length;

  const appsCount = apps.filter(
    (app) => app.kind === "app"
  ).length;

  const publishedCount = apps.filter(
    (app) => app.published
  ).length;

  return (
    <div dir={ar ? "rtl" : "ltr"} className="space-y-6">
      {!logged ? (
        <section className="mx-auto max-w-lg rounded-2xl border border-white/10 bg-panel p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-blue-500/15 text-blue-300">
              <ShieldCheck />
            </div>

            <div>
              <h2 className="font-bold">
                {tr("Administrator access", "دخول المدير")}
              </h2>
              <p className="text-xs text-slate-500">
                KHABAR STORE {tr("private dashboard", "لوحة التحكم الخاصة")}
              </p>
            </div>
          </div>

          {!configured && (
            <p className="mb-4 rounded-xl bg-amber-500/10 p-3 text-sm text-amber-200">
              {tr(
                "Supabase is not configured.",
                "لم يتم إعداد Supabase."
              )}
            </p>
          )}

          <form onSubmit={login} className="grid gap-4">
            <div>
              <label className="mb-2 block text-xs text-slate-400">
                {tr("Admin email", "البريد الإلكتروني للمدير")}
              </label>

              <input
                className={inputClass}
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="username"
              />
            </div>

            <div>
              <label className="mb-2 block text-xs text-slate-400">
                {tr("Password", "كلمة المرور")}
              </label>

              <input
                className={inputClass}
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={tr("Your password", "كلمة المرور")}
                autoComplete="current-password"
              />
            </div>

            <button
              disabled={busy || !configured}
              className="primary-btn mt-2 disabled:opacity-50"
            >
              <LogIn size={17} />
              {busy
                ? tr("Please wait...", "يرجى الانتظار...")
                : tr("Sign in", "تسجيل الدخول")}
            </button>
          </form>

          <p className="mt-5 text-xs leading-6 text-slate-500">
            {tr(
              "Database Row Level Security policies must protect all admin operations. Never expose your service-role key in frontend code.",
              "يجب أن تحمي سياسات Row Level Security جميع عمليات المدير في قاعدة البيانات. لا تضع مفتاح Service Role داخل كود الواجهة الأمامية."
            )}
          </p>
        </section>
      ) : (
        <>
          {/* DASHBOARD HEADER */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">
                KHABAR STORE
              </p>

              <h1 className="mt-1 text-2xl font-bold">
                {tr("Admin Dashboard", "لوحة تحكم المدير")}
              </h1>

              <p className="mt-1 text-sm text-slate-400">
                {tr(
                  "Manage your games and applications.",
                  "إدارة الألعاب والتطبيقات الخاصة بك."
                )}
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={loadApps}
                disabled={loading || busy}
                className="rounded-xl border border-white/10 px-4 py-2 text-sm hover:bg-white/5 disabled:opacity-50"
              >
                <RefreshCw size={15} className="mr-2 inline" />
                {tr("Refresh", "تحديث")}
              </button>

              <button
                onClick={logout}
                disabled={busy}
                className="rounded-xl border border-red-400/20 px-4 py-2 text-sm text-red-300 hover:bg-red-400/10 disabled:opacity-50"
              >
                {tr("Sign out", "تسجيل الخروج")}
              </button>
            </div>
          </div>

          {/* STATISTICS */}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              {
                label: tr("Total listings", "إجمالي العناصر"),
                value: apps.length,
                icon: Smartphone,
              },
              {
                label: tr("Games", "الألعاب"),
                value: gamesCount,
                icon: Gamepad2,
              },
              {
                label: tr("Applications", "التطبيقات"),
                value: appsCount,
                icon: Smartphone,
              },
              {
                label: tr("Published", "المنشورة"),
                value: publishedCount,
                icon: CheckCircle2,
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-panel p-5"
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs text-slate-400">
                    {stat.label}
                  </p>
                  <stat.icon size={18} className="text-blue-400" />
                </div>

                <p className="mt-3 text-3xl font-bold">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          {/* APPLICATIONS LIST */}
          <section className="rounded-2xl border border-white/10 bg-panel p-5">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold">
                  {tr("Applications & Games", "التطبيقات والألعاب")}
                </h2>

                <p className="text-xs text-slate-500">
                  {tr(
                    "Edit, publish, unpublish or delete listings.",
                    "تعديل العناصر أو نشرها أو إلغاء نشرها أو حذفها."
                  )}
                </p>
              </div>

              <button
                onClick={startNew}
                disabled={busy}
                className="primary-btn disabled:opacity-50"
              >
                <PlusCircle size={17} />
                {tr("Add new", "إضافة جديد")}
              </button>
            </div>

            <div className="mb-5 grid gap-3 md:grid-cols-[1fr_220px]">
              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                />

                <input
                  className={`${inputClass} pl-10`}
                  placeholder={tr(
                    "Search applications...",
                    "ابحث عن التطبيقات..."
                  )}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <select
                className={inputClass}
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="all">
                  {tr("All listings", "كل العناصر")}
                </option>
                <option value="games">
                  {tr("Games", "الألعاب")}
                </option>
                <option value="apps">
                  {tr("Applications", "التطبيقات")}
                </option>
                <option value="published">
                  {tr("Published", "المنشورة")}
                </option>
                <option value="unpublished">
                  {tr("Unpublished", "غير المنشورة")}
                </option>
              </select>
            </div>

            {loading ? (
              <div className="py-12 text-center text-sm text-slate-400">
                {tr(
                  "Loading applications...",
                  "جاري تحميل التطبيقات..."
                )}
              </div>
            ) : filteredApps.length === 0 ? (
              <div className="rounded-xl border border-dashed border-white/10 py-12 text-center">
                <Smartphone
                  className="mx-auto mb-3 text-slate-500"
                  size={30}
                />

                <p className="font-semibold">
                  {tr(
                    "No applications found",
                    "لم يتم العثور على تطبيقات"
                  )}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  {tr(
                    "Add a new listing or change your search.",
                    "أضف تطبيقاً أو غيّر كلمات البحث."
                  )}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredApps.map((app) => (
                  <div
                    key={app.id}
                    className="flex flex-col gap-4 rounded-xl border border-white/10 bg-black/10 p-4 md:flex-row md:items-center"
                  >
                    <div className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-xl bg-white/5">
                      {app.icon_url ? (
                        <img
                          src={app.icon_url}
                          alt={`${app.name} icon`}
                          className="h-full w-full object-cover"
                        />
                      ) : app.kind === "game" ? (
                        <Gamepad2 className="text-blue-300" />
                      ) : (
                        <Smartphone className="text-blue-300" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-bold">
                          {app.name}
                        </h3>

                        <span className="rounded-full bg-blue-500/10 px-2 py-1 text-[10px] text-blue-300">
                          {app.kind === "game"
                            ? tr("GAME", "لعبة")
                            : tr("APP", "تطبيق")}
                        </span>

                        <span
                          className={`rounded-full px-2 py-1 text-[10px] ${
                            app.published
                              ? "bg-emerald-500/10 text-emerald-300"
                              : "bg-amber-500/10 text-amber-300"
                          }`}
                        >
                          {app.published
                            ? tr("PUBLISHED", "منشور")
                            : tr("UNPUBLISHED", "غير منشور")}
                        </span>
                      </div>

                      <p className="mt-1 truncate text-xs text-slate-400">
                        {app.category} · {app.developer} · v{app.version}
                      </p>

                      <p className="mt-1 text-[11px] text-slate-500">
                        {app.downloads || 0} {tr("downloads", "تنزيل")}
                        {" · "}
                        {app.size_label}
                        {" · "}
                        {app.screenshots?.length || 0}{" "}
                        {tr("screenshots", "صور")}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => startEdit(app)}
                        disabled={busy}
                        className="rounded-lg border border-white/10 p-2 text-slate-300 hover:bg-white/10 disabled:opacity-50"
                        title={tr("Edit", "تعديل")}
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        onClick={() => togglePublished(app)}
                        disabled={busy}
                        className="rounded-lg border border-white/10 p-2 text-blue-300 hover:bg-blue-500/10 disabled:opacity-50"
                        title={
                          app.published
                            ? tr("Unpublish", "إلغاء النشر")
                            : tr("Publish", "نشر")
                        }
                      >
                        {app.published ? (
                          <EyeOff size={16} />
                        ) : (
                          <Eye size={16} />
                        )}
                      </button>

                      <button
                        onClick={() => deleteApp(app)}
                        disabled={busy}
                        className="rounded-lg border border-red-400/20 p-2 text-red-300 hover:bg-red-400/10 disabled:opacity-50"
                        title={tr("Delete", "حذف")}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* ADD / EDIT FORM */}
          {showForm && (
            <section className="rounded-2xl border border-blue-400/20 bg-panel p-5">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-bold">
                    {editing
                      ? tr("Edit application", "تعديل التطبيق")
                      : tr("Add new application", "إضافة تطبيق جديد")}
                  </h2>

                  <p className="text-xs text-slate-500">
                    {tr(
                      "Enter the listing information below.",
                      "أدخل بيانات التطبيق بالأسفل."
                    )}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={closeForm}
                  className="rounded-lg p-2 text-slate-400 hover:bg-white/10"
                >
                  <X size={19} />
                </button>
              </div>

              <form onSubmit={saveApp} className="grid gap-4">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs text-slate-400">
                      {tr("Application name", "اسم التطبيق")}
                    </label>

                    <input
                      className={inputClass}
                      required
                      value={form.name}
                      onChange={(e) => {
                        const value = e.target.value;

                        setForm((old) => ({
                          ...old,
                          name: value,
                          ...(!editing
                            ? { slug: makeSlug(value) }
                            : {}),
                        }));
                      }}
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs text-slate-400">
                      {tr("URL slug", "الرابط المختصر")}
                    </label>

                    <input
                      className={inputClass}
                      required
                      value={form.slug}
                      onChange={(e) =>
                        updateField("slug", e.target.value)
                      }
                      placeholder="my-awesome-game"
                    />
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs text-slate-400">
                      {tr("Type", "النوع")}
                    </label>

                    <select
                      className={inputClass}
                      value={form.kind}
                      onChange={(e) =>
                        updateField(
                          "kind",
                          e.target.value as "game" | "app"
                        )
                      }
                    >
                      <option value="game">
                        {tr("Game", "لعبة")}
                      </option>
                      <option value="app">
                        {tr("Application", "تطبيق")}
                      </option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs text-slate-400">
                      {tr("Category", "التصنيف")}
                    </label>

                    <input
                      className={inputClass}
                      value={form.category}
                      onChange={(e) =>
                        updateField("category", e.target.value)
                      }
                    />
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs text-slate-400">
                      {tr("Developer", "المطور")}
                    </label>

                    <input
                      className={inputClass}
                      value={form.developer}
                      onChange={(e) =>
                        updateField("developer", e.target.value)
                      }
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs text-slate-400">
                      {tr("Version", "الإصدار")}
                    </label>

                    <input
                      className={inputClass}
                      value={form.version}
                      onChange={(e) =>
                        updateField("version", e.target.value)
                      }
                    />
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs text-slate-400">
                      {tr("File size", "حجم الملف")}
                    </label>

                    <input
                      className={inputClass}
                      value={form.size_label}
                      onChange={(e) =>
                        updateField("size_label", e.target.value)
                      }
                      placeholder="86 MB"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs text-slate-400">
                      {tr("Minimum Android", "أقل إصدار أندرويد")}
                    </label>

                    <input
                      className={inputClass}
                      value={form.min_android}
                      onChange={(e) =>
                        updateField("min_android", e.target.value)
                      }
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-2 block text-xs text-slate-400">
                    {tr("Description", "الوصف")}
                  </label>

                  <textarea
                    className={`${inputClass} min-h-28`}
                    value={form.description}
                    onChange={(e) =>
                      updateField("description", e.target.value)
                    }
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs text-slate-400">
                      {tr("APK file", "ملف APK")}{" "}
                      {editing
                        ? `(${tr("optional", "اختياري")})`
                        : "*"}
                    </label>

                    <input
                      className={`${inputClass} text-xs`}
                      type="file"
                      accept=".apk,application/vnd.android.package-archive"
                      required={!editing}
                      onChange={(e) =>
                        setApk(e.target.files?.[0] || null)
                      }
                    />

                    {apk && (
                      <p className="mt-2 text-xs text-blue-300">
                        {tr("Selected:", "تم الاختيار:")} {apk.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="mb-2 block text-xs text-slate-400">
                      {tr("App icon (optional)", "أيقونة التطبيق (اختياري)")}
                    </label>

                    <input
                      className={`${inputClass} text-xs`}
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        setIcon(e.target.files?.[0] || null)
                      }
                    />

                    {icon && (
                      <p className="mt-2 text-xs text-blue-300">
                        {tr("Selected:", "تم الاختيار:")} {icon.name}
                      </p>
                    )}
                  </div>
                </div>

                {/* SCREENSHOTS */}
                <div className="rounded-2xl border border-white/10 bg-black/10 p-4">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Images size={19} className="text-blue-400" />

                      <div>
                        <h3 className="text-sm font-bold text-white">
                          {tr("Screenshots Gallery", "معرض الصور")}
                        </h3>

                        <p className="text-xs text-slate-500">
                          {tr(
                            "Upload up to 10 images.",
                            "يمكنك رفع 10 صور كحد أقصى."
                          )}
                        </p>
                      </div>
                    </div>

                    <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-300">
                      {currentScreenshots.length + screenshotFiles.length}/10
                    </span>
                  </div>

                  <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-blue-400/30 bg-blue-500/5 p-6 text-center transition hover:bg-blue-500/10">
                    <ImagePlus size={30} className="mb-3 text-blue-400" />

                    <span className="text-sm font-semibold text-slate-200">
                      {tr("Choose screenshots", "اختر صور المعرض")}
                    </span>

                    <span className="mt-1 text-xs text-slate-500">
                      {tr(
                        "Select multiple image files",
                        "يمكنك اختيار أكثر من صورة"
                      )}
                    </span>

                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      className="hidden"
                      disabled={
                        currentScreenshots.length + screenshotFiles.length >=
                        MAX_SCREENSHOTS
                      }
                      onChange={(e) => {
                        void handleScreenshotFiles(e.target.files);
                        e.target.value = "";
                      }}
                    />
                  </label>

                  {(currentScreenshots.length > 0 ||
                    screenshotFiles.length > 0) && (
                    <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                      {currentScreenshots.map((src, index) => (
                        <div
                          key={src}
                          className="relative overflow-hidden rounded-xl border border-white/10 bg-black/20"
                        >
                          <img
                            src={src}
                            alt={`${tr("Saved screenshot", "صورة محفوظة")} ${index + 1}`}
                            className="aspect-[9/16] w-full object-cover"
                          />

                          <button
                            type="button"
                            onClick={() => removeScreenshot(index)}
                            className="absolute right-2 top-2 rounded-lg bg-red-600 p-2 text-white shadow-lg transition hover:bg-red-500"
                            title={tr("Remove screenshot", "حذف الصورة")}
                          >
                            <X size={15} />
                          </button>

                          <span className="absolute bottom-2 left-2 rounded-md bg-black/75 px-2 py-1 text-[10px] text-white">
                            {tr("Saved", "محفوظة")}
                          </span>
                        </div>
                      ))}

                      {screenshotPreviews.map((src, index) => (
                        <div
                          key={`${screenshotFiles[index]?.name}-${index}`}
                          className="relative overflow-hidden rounded-xl border border-blue-400/30 bg-black/20"
                        >
                          <img
                            src={src}
                            alt={`${tr("New screenshot", "صورة جديدة")} ${index + 1}`}
                            className="aspect-[9/16] w-full object-cover"
                          />

                          <button
                            type="button"
                            onClick={() => removeNewScreenshot(index)}
                            className="absolute right-2 top-2 rounded-lg bg-red-600 p-2 text-white shadow-lg transition hover:bg-red-500"
                            title={tr("Remove new screenshot", "حذف الصورة الجديدة")}
                          >
                            <X size={15} />
                          </button>

                          <span className="absolute bottom-2 left-2 rounded-md bg-blue-600 px-2 py-1 text-[10px] text-white">
                            {tr("New", "جديدة")}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  <p className="mt-3 text-xs leading-5 text-slate-500">
                    {tr(
                      "New images will be uploaded when you save. Removing a saved image removes it from the gallery and attempts to delete its stored file after saving.",
                      "سيتم رفع الصور الجديدة عند الحفظ. حذف صورة محفوظة يزيلها من المعرض ويحاول حذف ملفها من التخزين بعد الحفظ."
                    )}
                  </p>
                </div>

                {/* FORM ACTIONS */}
                <div className="flex flex-wrap gap-3 border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowPreview(true)}
                    className="inline-flex items-center gap-2 rounded-xl border border-blue-400/30 bg-blue-500/10 px-5 py-3 text-sm font-semibold text-blue-300 transition hover:bg-blue-500/20"
                  >
                    <MonitorPlay size={18} />
                    {tr("Preview page", "معاينة الصفحة")}
                  </button>

                  <button
                    disabled={busy}
                    className="primary-btn disabled:opacity-50"
                  >
                    <UploadCloud size={17} />

                    {busy
                      ? tr("Saving...", "جاري الحفظ...")
                      : editing
                      ? tr("Save changes", "حفظ التعديلات")
                      : tr("Upload application", "رفع التطبيق")}
                  </button>

                  <button
                    type="button"
                    onClick={closeForm}
                    disabled={busy}
                    className="rounded-xl border border-white/10 px-5 py-3 text-sm text-slate-300 hover:bg-white/5 disabled:opacity-50"
                  >
                    {tr("Cancel", "إلغاء")}
                  </button>
                </div>
              </form>
            </section>
          )}
        </>
      )}

      {/* PREVIEW MODAL */}
      {showPreview && showForm && (
        <div
          className="fixed inset-0 z-[100] overflow-y-auto bg-black/85 p-3 backdrop-blur-sm sm:p-6"
          onClick={() => setShowPreview(false)}
        >
          <div className="mx-auto my-4 max-w-4xl">
            <div
              className="overflow-hidden rounded-2xl border border-white/10 bg-[#101827] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">
                    KHABAR STORE
                  </p>

                  <h2 className="mt-1 text-lg font-bold">
                    {tr("Page Preview", "معاينة الصفحة")}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setShowPreview(false)}
                  className="rounded-xl border border-white/10 p-2 text-slate-300 hover:bg-white/10"
                  title={tr("Close preview", "إغلاق المعاينة")}
                >
                  <X size={20} />
                </button>
              </div>

              <div className="mx-auto max-w-3xl space-y-6 p-5 sm:p-8">
                <div className="rounded-2xl border border-blue-400/20 bg-gradient-to-br from-blue-500/15 via-[#152238] to-[#101827] p-5 sm:p-7">
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                    <div className="grid h-24 w-24 shrink-0 place-items-center overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-xl">
                      {previewIcon ? (
                        <img
                          src={previewIcon}
                          alt="Application icon preview"
                          className="h-full w-full object-cover"
                        />
                      ) : form.kind === "game" ? (
                        <Gamepad2 size={42} className="text-blue-300" />
                      ) : (
                        <Smartphone size={42} className="text-blue-300" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="mb-3 flex flex-wrap gap-2">
                        <span className="rounded-full bg-blue-500/20 px-3 py-1 text-xs text-blue-300">
                          {form.kind === "game"
                            ? tr("GAME", "لعبة")
                            : tr("APPLICATION", "تطبيق")}
                        </span>

                        <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-300">
                          {form.category || tr("Category", "التصنيف")}
                        </span>

                        <span className="rounded-full bg-amber-500/10 px-3 py-1 text-xs text-amber-300">
                          {tr("PREVIEW", "معاينة")}
                        </span>
                      </div>

                      <h1 className="break-words text-2xl font-extrabold text-white sm:text-3xl">
                        {form.name || tr("Your application name", "اسم التطبيق")}
                      </h1>

                      <p className="mt-2 text-sm text-slate-400">
                        {tr("Developed by", "تطوير")}{" "}
                        {form.developer || "Khabar Studio"}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        {tr("Version", "الإصدار")}{" "}
                        {form.version || "1.0.0"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    {
                      label: tr("Version", "الإصدار"),
                      value: form.version || "—",
                    },
                    {
                      label: tr("Size", "الحجم"),
                      value: previewSize,
                    },
                    {
                      label: tr("Android", "أندرويد"),
                      value: form.min_android || "—",
                    },
                    {
                      label: tr("Category", "التصنيف"),
                      value: form.category || "—",
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
                    >
                      <p className="text-[11px] text-slate-500">
                        {item.label}
                      </p>

                      <p className="mt-2 break-words text-sm font-semibold text-white">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>

                <section>
                  <h3 className="mb-3 text-lg font-bold text-white">
                    {tr("About this", "حول هذا")}{" "}
                    {form.kind === "game"
                      ? tr("game", "اللعبة")
                      : tr("application", "التطبيق")}
                  </h3>

                  <p className="whitespace-pre-wrap break-words text-sm leading-7 text-slate-300">
                    {form.description ||
                      tr(
                        "Your application description will appear here.",
                        "سيظهر وصف التطبيق هنا."
                      )}
                  </p>
                </section>

                <section>
                  <div className="mb-4 flex items-center justify-between">
                    <h3 className="text-lg font-bold text-white">
                      {tr("Screenshots", "صور التطبيق")}
                    </h3>

                    <span className="text-xs text-slate-500">
                      {previewScreenshots.length}{" "}
                      {tr("images", "صور")}
                    </span>
                  </div>

                  {previewScreenshots.length > 0 ? (
                    <div className="flex gap-3 overflow-x-auto pb-3">
                      {previewScreenshots.map((src, index) => (
                        <div
                          key={`${src}-${index}`}
                          className="w-40 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-black/20 sm:w-48"
                        >
                          <img
                            src={src}
                            alt={`${tr("Preview screenshot", "صورة معاينة")} ${index + 1}`}
                            className="aspect-[9/16] w-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="rounded-xl border border-dashed border-white/10 p-8 text-center text-sm text-slate-500">
                      {tr(
                        "No screenshots added yet.",
                        "لم تتم إضافة صور حتى الآن."
                      )}
                    </div>
                  )}
                </section>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <button
                    type="button"
                    disabled
                    className="w-full rounded-xl bg-blue-600 px-5 py-4 text-center font-bold text-white opacity-90"
                  >
                    <span className="inline-flex items-center justify-center gap-2">
                      <UploadCloud size={19} />
                      {tr("Download APK", "تنزيل APK")}
                    </span>
                  </button>

                  <p className="mt-3 text-center text-xs text-slate-500">
                    {tr(
                      "This is a preview. The download button is not active here.",
                      "هذه معاينة فقط. زر التنزيل غير مفعل هنا."
                    )}
                  </p>
                </div>

                <div className="rounded-xl border border-amber-400/20 bg-amber-500/5 p-4 text-xs leading-6 text-amber-200">
                  <strong>
                    {tr("Preview mode:", "وضع المعاينة:")}
                  </strong>{" "}
                  {tr(
                    "This shows your current unsaved information. Close this window to continue editing.",
                    "تعرض هذه المعاينة البيانات الحالية قبل الحفظ. أغلق النافذة للعودة إلى التعديل."
                  )}
                </div>
              </div>

              <div className="flex justify-end border-t border-white/10 p-4">
                <button
                  type="button"
                  onClick={() => setShowPreview(false)}
                  className="rounded-xl border border-white/10 px-5 py-2.5 text-sm text-slate-200 hover:bg-white/5"
                >
                  {tr("Back to editing", "العودة للتعديل")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* NOTIFICATIONS */}
      {message && (
        <div
          role="status"
          aria-live="polite"
          className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
            messageType === "error"
              ? "border-red-400/20 bg-red-500/10 text-red-200"
              : "border-emerald-400/20 bg-emerald-500/10 text-emerald-200"
          }`}
        >
          {messageType === "error" ? (
            <AlertCircle size={18} className="shrink-0" />
          ) : (
            <CheckCircle2 size={18} className="shrink-0" />
          )}

          <span>{message}</span>
        </div>
      )}
    </div>
  );
}
