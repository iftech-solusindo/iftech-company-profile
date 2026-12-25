import { pageMetadata } from "../lib/metadata";
import SolutionsView from "./SolutionsView";

export const metadata = pageMetadata(
  "/solutions",
  "Solusi",
  "Pengembangan web, aplikasi mobile, custom software, desain UI/UX, dan pengadaan perangkat IT dari IFTECH Solusindo.",
);

export default function SolutionsPage() {
  return <SolutionsView />;
}
