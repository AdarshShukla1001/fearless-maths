import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MathsStory } from "@/components/story/MathsStory";

export const metadata: Metadata = { title: "Draw your child’s maths story", description: "Five things to drag, build and write about your child and maths. Two minutes, free, nothing saved." };

export default function Page() {
  return <><Header /><main id="main"><MathsStory /></main><Footer /></>;
}
