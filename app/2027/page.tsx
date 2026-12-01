import type { Metadata } from "next";
import { Edition2027Home } from "@/components/EditionLanding";

export const metadata: Metadata = {
  title: "Editie 2027 | Go Away Day",
  description: "Tien geheime bestemmingen, dagelijkse multiplechoicestellingen en wekelijkse AI-afvallers. Samen bepalen Erik en Benno hun reis van 8 of 9 t/m 12 oktober 2027.",
};

export default function Edition2027Page() {
  return <Edition2027Home />;
}
