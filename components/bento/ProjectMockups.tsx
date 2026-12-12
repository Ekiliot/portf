"use client";

import Image from "next/image";
import { ProjectMockupId } from "@/data/translations";

function PhoneFrame({
  children,
  bgClass = "bg-[#FAF9F6]",
}: {
  children: React.ReactNode;
  bgClass?: string;
}) {
  return (
    <div className="relative mx-auto w-[238px] overflow-hidden rounded-t-[34px] border-[5px] border-b-0 border-[#232327] bg-[#161619] shadow-[0_28px_70px_-20px_rgba(0,0,0,0.95)] ring-1 ring-white/[0.1]">
      {/* Subtle Dynamic Island notch */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-2 left-1/2 z-20 h-[14px] w-[62px] -translate-x-1/2 rounded-full bg-[#09090B] ring-1 ring-white/[0.06]"
      />

      {/* Screen viewport */}
      <div
        className={`relative h-[335px] w-full overflow-hidden rounded-t-[28px] pt-5 ${bgClass}`}
      >
        {children}
      </div>
    </div>
  );
}

function AuraNailsPreview() {
  return (
    <PhoneFrame bgClass="bg-[#FAF9F6]">
      <div className="relative h-full w-full overflow-hidden">
        <Image
          src="/previews/aura-nails-v2.png"
          alt="Aura Nails Chișinău — мобильная версия сайта"
          fill
          sizes="240px"
          className="scale-[1.02] object-cover object-top"
        />
      </div>
    </PhoneFrame>
  );
}

function RoastAndGoPreview() {
  return (
    <PhoneFrame bgClass="bg-[#F5F2EB]">
      <div className="relative h-full w-full overflow-hidden">
        <Image
          src="/previews/roast-and-go-v2.png"
          alt="Roast & Go — мобильное QR-меню"
          fill
          sizes="240px"
          className="scale-[1.02] object-cover object-top"
        />
      </div>
    </PhoneFrame>
  );
}

function LuxeGiftBoxPreview() {
  return (
    <PhoneFrame bgClass="bg-[#0C0C0E]">
      <div className="relative h-full w-full overflow-hidden">
        <Image
          src="/previews/luxe-gift-box-v2.png"
          alt="Luxe Gift Box — мобильная версия каталога"
          fill
          sizes="240px"
          className="scale-[1.02] object-cover object-top"
        />
      </div>
    </PhoneFrame>
  );
}

export function ProjectMockup({ id }: { id: ProjectMockupId }) {
  switch (id) {
    case "aura-nails":
      return <AuraNailsPreview />;
    case "roast-and-go":
      return <RoastAndGoPreview />;
    case "luxe-gift-box":
      return <LuxeGiftBoxPreview />;
  }
}
