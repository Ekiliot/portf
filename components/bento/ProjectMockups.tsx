"use client";

import Image from "next/image";
import { ProjectMockupId } from "@/data/translations";

export type MockupSize = "featured" | "compact" | "sheet";

function PhoneFrame({
  children,
  bgClass = "bg-[#FAF9F6]",
  size = "compact",
}: {
  children: React.ReactNode;
  bgClass?: string;
  size?: MockupSize;
}) {
  const frameSize =
    size === "featured"
      ? "w-[268px] sm:w-[292px]"
      : size === "sheet"
        ? "w-[238px]"
        : "w-[248px] sm:w-[266px]";

  const screenHeight =
    size === "featured"
      ? "h-[355px] sm:h-[385px]"
      : size === "sheet"
        ? "h-[335px]"
        : "h-[295px] sm:h-[340px]";

  return (
    <div
      className={`relative mx-auto ${frameSize} overflow-hidden rounded-t-[34px] border-[5px] border-b-0 border-[#232327] bg-[#161619] shadow-[0_28px_70px_-20px_rgba(0,0,0,0.95)] ring-1 ring-white/[0.12]`}
    >
      {/* Subtle Dynamic Island notch */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-2 left-1/2 z-20 h-[14px] w-[62px] -translate-x-1/2 rounded-full bg-[#09090B] ring-1 ring-white/[0.06]"
      />

      {/* Screen viewport */}
      <div
        className={`relative ${screenHeight} w-full overflow-hidden rounded-t-[28px] pt-5 ${bgClass}`}
      >
        {children}
      </div>
    </div>
  );
}

const PREVIEW_META: Record<
  ProjectMockupId,
  { src: string; alt: string; bgClass: string }
> = {
  "aura-nails": {
    src: "/previews/aura-nails-v2.png",
    alt: "Aura Nails Chișinău — мобильная версия сайта",
    bgClass: "bg-[#FAF9F6]",
  },
  "roast-and-go": {
    src: "/previews/roast-and-go-v2.png",
    alt: "Roast & Go — мобильное QR-меню",
    bgClass: "bg-[#F5F2EB]",
  },
  "luxe-gift-box": {
    src: "/previews/luxe-gift-box-v2.png",
    alt: "Luxe Gift Box — мобильная версия каталога",
    bgClass: "bg-[#0C0C0E]",
  },
};

export function ProjectMockup({
  id,
  size = "compact",
}: {
  id: ProjectMockupId;
  size?: MockupSize;
}) {
  const meta = PREVIEW_META[id];
  return (
    <PhoneFrame bgClass={meta.bgClass} size={size}>
      <div className="relative h-full w-full overflow-hidden">
        <Image
          src={meta.src}
          alt={meta.alt}
          fill
          sizes="(max-width: 640px) 270px, 300px"
          className="scale-[1.02] object-cover object-top"
        />
      </div>
    </PhoneFrame>
  );
}
