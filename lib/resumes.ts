import type { ResumeLink, ResumeManifest } from "@/types/resume";

const BASE_URL = (
  process.env.RESUME_BASE_URL ||
  "https://dubccshnzuayvwaiudox.supabase.co/storage/v1/object/public/portfolio-assets"
).replace(/\/+$/, "");

const REVALIDATE_SECONDS = 300;
const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/**
 * Reads the resume manifest from object storage (server-side, ISR-cached) and
 * returns validated links. Returns [] if the manifest is unavailable or invalid.
 */
export async function getResumes(): Promise<ResumeLink[]> {
  try {
    const res = await fetch(`${BASE_URL}/resumes/index.json`, {
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const manifest = (await res.json()) as ResumeManifest;
    if (!manifest || !Array.isArray(manifest.resumes)) throw new Error("invalid manifest");

    const links = manifest.resumes
      .filter(
        (item) =>
          typeof item?.slug === "string" &&
          typeof item?.label === "string" &&
          SLUG_RE.test(item.slug) &&
          item.path === `resumes/${item.slug}/Resume.pdf`,
      )
      .map<ResumeLink>((item) => ({
        slug: item.slug,
        label: item.label,
        url: `${BASE_URL}/${item.path}`,
        isDefault: item.slug === manifest.default,
      }));

    return links.sort((a, b) => Number(b.isDefault) - Number(a.isDefault) || a.label.localeCompare(b.label));
  } catch (error) {
    console.error("[resumes] Failed to load resume manifest:", error);
    return [];
  }
}
