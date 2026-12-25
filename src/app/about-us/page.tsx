import { pageMetadata } from "../lib/metadata";
import AboutView from "./AboutView";

export const metadata = pageMetadata(
  "/about-us",
  "Tentang Kami",
  "Mengenal IFTECH Solusindo, perusahaan teknologi yang membantu bisnis membangun solusi digital yang relevan, terukur, dan siap berkembang.",
);

export default function AboutPage() {
  return <AboutView />;
}
