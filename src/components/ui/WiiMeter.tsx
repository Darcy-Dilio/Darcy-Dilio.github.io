import { cn } from "@/lib/cn";
import { levelLabels } from "@/data/site";

export function WiiMeter({
  name,
  level,
  className,
}: {
  name: string;
  level: 1 | 2 | 3 | 4 | 5;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-[12.5px] font-bold text-[#506069]">{name}</span>
        <span className="text-[9px] font-extrabold uppercase tracking-[0.14em] text-[#95a1a7]">
          {levelLabels[level - 1]}
        </span>
      </div>
      <div
        role="meter"
        aria-label={name}
        aria-valuemin={1}
        aria-valuemax={5}
        aria-valuenow={level}
        className="mt-1.5 flex gap-1"
      >
        {Array.from({ length: 5 }).map((_, index) => {
          const filled = index < level;
          return (
            <span
              key={index}
              className={cn(
                "h-[7px] flex-1 rounded-[2px] border",
                filled
                  ? "border-[#118bbb] bg-[linear-gradient(180deg,#8bdff4,#25a7d8)] shadow-[inset_0_1px_0_rgba(255,255,255,.75)]"
                  : "border-[#d2dce1] bg-[#edf1f3] shadow-[inset_0_1px_2px_rgba(64,84,96,.08)]",
              )}
            />
          );
        })}
      </div>
    </div>
  );
}
