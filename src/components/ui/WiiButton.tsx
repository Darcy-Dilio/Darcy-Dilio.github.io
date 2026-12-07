"use client";

import type { LucideIcon } from "lucide-react";
import type { MouseEvent, ReactNode } from "react";

import { cn } from "@/lib/cn";
import { useSound } from "@/lib/sound";

type WiiButtonVariant = "primary" | "silver" | "ghost";
type WiiButtonSize = "sm" | "md" | "lg";

interface WiiButtonProps {
  children: ReactNode;
  variant?: WiiButtonVariant;
  size?: WiiButtonSize;
  icon?: LucideIcon;
  iconRight?: LucideIcon;
  href?: string;
  onClick?: (event: MouseEvent<HTMLElement>) => void;
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
  title?: string;
}

const base =
  "relative inline-flex select-none items-center justify-center overflow-hidden rounded-full border font-bold leading-none transition-[filter,box-shadow,transform] duration-150 active:translate-y-[1px] disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<WiiButtonVariant, string> = {
  primary:
    "border-[#0c85b4] bg-[linear-gradient(180deg,#6fd6f0_0%,#2cb2e2_46%,#158fc2_100%)] text-white shadow-[inset_0_1px_0_rgba(255,255,255,.75),0_2px_0_#0a6c93,0_5px_12px_-4px_rgba(15,110,145,.5)] hover:brightness-[1.05]",
  silver:
    "border-[#bcc8ce] bg-[linear-gradient(180deg,#ffffff_0%,#f3f6f7_46%,#e0e7ea_100%)] text-[#506069] shadow-[inset_0_1px_0_#fff,0_2px_0_#c2cdd3,0_3px_8px_-4px_rgba(50,70,80,.28)] hover:brightness-[1.02]",
  ghost:
    "border-transparent bg-transparent text-[#586971] shadow-none hover:bg-[#e8eef1]",
};

const sizes: Record<WiiButtonSize, string> = {
  sm: "gap-1.5 px-3 py-1.5 text-[11px]",
  md: "gap-2 px-4 py-2 text-[12.5px]",
  lg: "gap-2 px-5 py-2.5 text-[13.5px]",
};

const iconSizes: Record<WiiButtonSize, number> = { sm: 13, md: 15, lg: 17 };

export function WiiButton({
  children,
  variant = "silver",
  size = "md",
  icon: Icon,
  iconRight: IconRight,
  href,
  onClick,
  type = "button",
  disabled,
  className,
  ariaLabel,
  title,
}: WiiButtonProps) {
  const { play } = useSound();
  const isExternal = Boolean(href && /^https?:\/\//i.test(href));

  const shared = {
    className: cn(base, variants[variant], sizes[size], className),
    onPointerEnter: () => play("hover"),
    onClick: (event: MouseEvent<HTMLElement>) => {
      if (disabled) return;
      play("select");
      onClick?.(event);
    },
    "aria-label": ariaLabel,
    title,
  };

  const content = (
    <span className="relative z-10 inline-flex items-center gap-2">
      {Icon ? <Icon size={iconSizes[size]} strokeWidth={2.4} aria-hidden /> : null}
      <span>{children}</span>
      {IconRight ? (
        <IconRight size={iconSizes[size]} strokeWidth={2.4} aria-hidden />
      ) : null}
      {isExternal ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </span>
  );

  return (
    <>
      {href ? (
        <a
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noreferrer noopener" : undefined}
          {...shared}
        >
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-1 top-0 h-[48%] rounded-t-full bg-gradient-to-b from-white/35 to-transparent"
          />
          {content}
        </a>
      ) : (
        <button type={type} disabled={disabled} {...shared}>
          <span
            aria-hidden
            className="pointer-events-none absolute inset-x-1 top-0 h-[48%] rounded-t-full bg-gradient-to-b from-white/35 to-transparent"
          />
          {content}
        </button>
      )}
    </>
  );
}
