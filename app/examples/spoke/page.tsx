import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "../../../skills/design-skill/assets/starter.css";
import "../../../skills/design-skill/assets/product.css";
import { ExampleBar, DesignNotes } from "../example-frame";
import { Workshop } from "./workshop";
import "./spoke.css";
export const metadata: Metadata = {
  title: "Spoke Workshop example",
  description: "A fictional job board for a bike workshop, built with the Design Skill product kit.",
  alternates: { canonical: "/examples/spoke" },
};
export default function SpokeExample() {
  return (
    <>
      <ExampleBar slug="spoke" />
      <Workshop />
      <DesignNotes slug="spoke" />
    </>
  );
}
