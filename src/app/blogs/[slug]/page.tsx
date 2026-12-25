import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { decodeSlug, getBlog } from "../../lib/data";
import { pageMetadata } from "../../lib/metadata";
import BlogDetailView from "./BlogDetailView";

export const revalidate = 60;

export function generateStaticParams() {
  return [];
}

async function load(params: Promise<{ slug: string }>) {
  const slug = decodeSlug((await params).slug);
  return (slug && (await getBlog(slug))) || notFound();
}

export async function generateMetadata({
  params,
}: PageProps<"/blogs/[slug]">): Promise<Metadata> {
  const blog = await load(params);
  return pageMetadata(
    `/blogs/${encodeURIComponent(blog.slug)}`,
    blog.title,
    blog.excerpt,
  );
}

export default async function BlogDetailPage({
  params,
}: PageProps<"/blogs/[slug]">) {
  return <BlogDetailView blog={await load(params)} />;
}
