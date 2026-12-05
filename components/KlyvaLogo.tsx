import React from "react";
import Image from "next/image";

interface KlyvaLogoProps {
  showPositioning?: boolean;
  size?: "nav" | "footer";
}

export function KlyvaLogo({
  showPositioning = false,
  size = "nav",
}: KlyvaLogoProps) {
  return (
    <div className="inline-flex flex-col select-none">
      <Image
        src="/klyva-logo.png"
        alt="KLYVA Technologies"
        width={947}
        height={222}
        priority
        className={
          size === "footer"
            ? "h-9 w-auto object-contain sm:h-10"
            : "h-7 w-auto object-contain sm:h-8 lg:h-9"
        }
      />
      {showPositioning && (
        <span className="mt-2 whitespace-nowrap font-mono text-[9.5px] font-medium tracking-[0.16em] text-slate-500 uppercase">
          R&amp;D | INNOVATION | TECHNOLOGY
        </span>
      )}
    </div>
  );
}
