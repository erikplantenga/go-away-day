import type { Metadata } from "next";
import { Edition2027Home } from "@/components/EditionLanding";

export const metadata: Metadata = {
  title: "Editie 2027 | Go Away Day",
  description: "Een nieuwe editie voor Erik en Benno: tien weken spinnen op basis van antwoorden op willekeurige multiplechoicevragen. Het spel bouwen we samen.",
};

export default function Edition2027Page() {
  return <Edition2027Home />;
}
