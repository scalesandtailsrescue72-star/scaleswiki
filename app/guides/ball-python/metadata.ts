import type { Metadata } from "next";

export function ballPythonMetadata(title: string, description: string, chapter?: string): Metadata {
  const url = chapter ? `/guides/ball-python/${chapter}` : "/guides/ball-python";
  const socialTitle = `${title} | ScalesWiki`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title: socialTitle, description, url, type: "website", siteName: "ScalesWiki" },
    twitter: { card: "summary", title: socialTitle, description },
  };
}
