import { WorkPageSection } from "../components/sections/WorkSection";
import figmaCloneImage from "../assets/figmaclone.jpg";
import grandNancyImage from "../assets/grandnancy.jpg";

export default function WorkPage() {
  return <WorkPageSection projects={[
    {
      title: "Figma Clone",
      description: "A front-end recreation of Figma’s design interface, built to replicate its modern UI, canvas-based workflow, and interactive design experience.",
      meta: "Product UI",
      image: figmaCloneImage,
      link: "https://figma-clone-rho-murex.vercel.app/",
    },
    {
      title: "Grand Nancy Hotel",
      description: "A refined hospitality website with elegant storytelling, room highlights, and a premium booking feel.",
      meta: "Hospitality Brand",
      image: grandNancyImage,
      link: "https://grand-nancy-hotel.vercel.app/",
    },
    {
      title: "Her Space",
      description: "A warm and expressive digital experience designed with women, creativity, and community in mind.",
      meta: "Content Design",
    },
  ]} />;
}
