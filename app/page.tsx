// Client Server Trennung, sonst Probleme mit Vercel und Next
import { Suspense } from "react";
import PageClient from "./pageclient";

export default function Page() {
  return (
    <Suspense fallback={<div>Lädt die Seite…</div>}>
      <PageClient />
    </Suspense>
  );
}
