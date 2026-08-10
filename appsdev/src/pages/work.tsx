import { WorkPageSection } from "../components/sections/WorkSection";

export default function WorkPage() {
  return <WorkPageSection projects={[
    {
      title: "North Studio",
      description: "A calm dashboard experience for a design-led team with a clear focus on everyday workflows.",
      meta: "Product UI",
    },
    {
      title: "Lumen Launch",
      description: "A clean marketing website built to feel polished, fast, and easy to navigate.",
      meta: "Marketing Site",
    },
    {
      title: "Field Notes",
      description: "A lightweight content experience with thoughtful layouts and a strong editorial feel.",
      meta: "Content Design",
    },
  ]} />;
}
