import { getProjects } from "../../lib/data";
import { pageMetadata } from "../../lib/metadata";
import ProjectsView from "../ProjectsView";

export const revalidate = 60;

export const metadata = pageMetadata(
  "/projects",
  "Proyek",
  "Proyek perangkat lunak dan solusi sektor pemerintahan yang dikerjakan IFTECH Solusindo.",
);

export default async function ProjectsPage() {
  return <ProjectsView data={await getProjects()} />;
}
