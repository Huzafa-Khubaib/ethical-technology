"use client";

import dynamic from "next/dynamic";
import { AuroraField } from "@/components/motion/AuroraField";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { SmoothScroll } from "@/components/motion/SmoothScroll";

const CustomCursor = dynamic(
  () => import("@/components/motion/CustomCursor").then((mod) => mod.CustomCursor),
  { ssr: false }
);

export function MotionRoot() {
  return (
    <>
      <SmoothScroll />
      <ScrollProgress />
      <AuroraField />
      <CustomCursor />
    </>
  );
}
