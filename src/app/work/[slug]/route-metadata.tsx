import type { Metadata } from "next";
import { projects } from "@/lib/projects";
import CaseStudyClientPage from "./client";

// Server component: handles metadata generation
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) {
    return {
      title: "Project Not Found — Prem Dangar",
    };
  }
  return {
    title: `${project.title} — Prem Dangar`,
    description: project.description,
    openGraph: {
      title: `${project.title} — Prem Dangar`,
      description: project.description,
      type: "article",
      ...(project.thumbnail ? { images: [{ url: project.thumbnail }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — Prem Dangar`,
      description: project.description,
    },
  };
}

// Default export delegates to client component
export default function WorkPage() {
  return <CaseStudyClientPage />;
}
