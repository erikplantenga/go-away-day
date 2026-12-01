import type { Metadata } from "next";
import { EditionsHome } from "@/components/EditionLanding";

export const metadata: Metadata = {
  title: "Alle edities | Go Away Day",
  description: "De reizen van Erik en Benno. Open editie 2026 of werk samen aan het volgende avontuur in 2027.",
};

export default function EditionsPage() {
  return <EditionsHome />;
}
