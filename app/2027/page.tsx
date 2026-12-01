import type { Metadata } from "next";
import { Edition2027Home } from "@/components/EditionLanding";

export const metadata: Metadata = {
  title: "Editie 2027 | Go Away Day",
  description: "Samen plannen Erik en Benno hun volgende avontuur: 2–6 oktober 2027. WO2, fietsen, stadjes en een goed biertje.",
};

export default function Edition2027Page() {
  return <Edition2027Home />;
}
