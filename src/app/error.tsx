"use client";

import StatusPage from "./components/global/StatusPage";

export default function ErrorPage({ retry }: { retry: () => void }) {
  return <StatusPage kind="failed" onRetry={retry} />;
}
