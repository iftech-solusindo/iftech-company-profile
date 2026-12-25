import { pageMetadata } from "../lib/metadata";
import ContactView from "./ContactView";

export const metadata = pageMetadata(
  "/contactus",
  "Kontak",
  "Hubungi IFTECH Solusindo untuk konsultasi pengembangan software, aplikasi, dan pengadaan perangkat teknologi.",
);

export default function ContactPage() {
  return <ContactView />;
}
