import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

export function TechTag({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[6px] border border-[#ccd7dc] bg-white px-2 py-1 text-[10.5px] font-bold leading-none text-[#5c6c75] shadow-[inset_0_1px_0_#fff,0_1px_1px_rgba(50,70,80,.05)]",
        className,
      )}
    >
      {children}
    </span>
  );
}
