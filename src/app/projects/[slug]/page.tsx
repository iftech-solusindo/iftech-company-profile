import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { decodeSlug, getProject } from "../../lib/data";
import { pageMetadata } from "../../lib/metadata";
import ProjectDetailView from "./ProjectDetailView";

export const revalidate = 60;

export function generateStaticParams() {
  return [];
}

async function load(params: Promise<{ slug: string }>) {
  const slug = decodeSlug((await params).slug);
  return (slug && (await getProject(slug))) || notFound();
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = await load(params);
  return pageMetadata(
    `/projects/${encodeURIComponent(project.slug)}`,
    project.title,
    project.projectDetails?.slice(0, 160),
  );
}

export default async function ProjectDetailPage({
  params,
}: PageProps<"/projects/[slug]">) {
  return <ProjectDetailView project={await load(params)} />;
}
