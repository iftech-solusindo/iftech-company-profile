import { getBlogs } from "../../lib/data";
import { pageMetadata } from "../../lib/metadata";
import BlogsView from "../BlogsView";

export const revalidate = 60;

export const metadata = pageMetadata(
  "/blogs",
  "Blog",
  "Wawasan seputar teknologi, pengembangan perangkat lunak, dan transformasi digital dari IFTECH Solusindo.",
);

export default async function BlogsPage() {
  return <BlogsView data={await getBlogs()} />;
}
