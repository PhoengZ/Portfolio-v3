/** Manifest published by the home-resume workflow at `resumes/index.json`. */
export interface ResumeManifestItem {
  slug: string;
  label: string;
  path: string;
  sha256?: string;
  updatedAt?: string;
}

export interface ResumeManifest {
  generatedAt?: string;
  default: string;
  resumes: ResumeManifestItem[];
}

/** Validated resume ready for rendering (url is built locally, never taken from the manifest). */
export interface ResumeLink {
  slug: string;
  label: string;
  url: string;
  isDefault: boolean;
}
