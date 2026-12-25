import StatusPage from "./components/global/StatusPage";

export const metadata = { title: "Halaman tidak ditemukan" };

export default function NotFound() {
  return <StatusPage kind="missing" />;
}
