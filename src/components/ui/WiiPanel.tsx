import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

interface WiiPanelProps {
  title: string;
  icon?: LucideIcon;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}

export function WiiPanel({
  title,
  icon: Icon,
  action,
  children,
  className,
  bodyClassName,
}: WiiPanelProps) {
  return (
    <section
      className={cn(
        "overflow-hidden rounded-[12px] border border-[#c7d2d8] bg-white shadow-[inset_0_1px_0_#fff,0_2px_0_rgba(255,255,255,.55),0_5px_14px_-10px_rgba(45,70,85,.4)]",
        className,
      )}
    >
      <header className="flex items-center gap-2 border-b border-[#d7e0e4] bg-[linear-gradient(180deg,#fcfdfe,#eef2f4)] px-4 py-2.5">
        {Icon ? (
          <span className="grid h-5 w-5 place-items-center rounded-[5px] border border-[#bcd0d8] bg-white text-[#3b9bc0] shadow-[inset_0_1px_0_#fff]">
            <Icon size={11} strokeWidth={2.6} aria-hidden />
          </span>
        ) : null}
        <h3 className="text-[10.5px] font-extrabold uppercase tracking-[0.18em] text-[#65747c]">
          {title}
        </h3>
        {action ? <div className="ml-auto">{action}</div> : null}
      </header>
      <div className={cn("p-4 md:p-5", bodyClassName)}>{children}</div>
    </section>
  );
}
