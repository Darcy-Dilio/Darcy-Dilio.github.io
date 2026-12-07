import { useId } from "react";

import { cn } from "@/lib/cn";

const VARIANTS = [
  {
    skin: "#f3cdae",
    light: "#fbe5d3",
    shade: "#dfb291",
    hair: "#3b2a21",
    shirt: "#2ba7d8",
    style: "short",
    glasses: true,
  },
  {
    skin: "#cf966c",
    light: "#e8ba96",
    shade: "#b5794f",
    hair: "#2a1d17",
    shirt: "#dd7548",
    style: "bob",
    glasses: false,
  },
  {
    skin: "#a76f4c",
    light: "#c98f68",
    shade: "#8b5838",
    hair: "#4a2d1d",
    shirt: "#71b879",
    style: "curly",
    glasses: false,
  },
  {
    skin: "#7d5238",
    light: "#9b6a4a",
    shade: "#634029",
    hair: "#1e1712",
    shirt: "#8c82d8",
    style: "buzz",
    glasses: false,
  },
] as const;

type MiiVariant = 0 | 1 | 2 | 3;

export function MiiFace({
  variant = 0,
  className,
}: {
  variant?: MiiVariant;
  className?: string;
}) {
  const rawId = useId();
  const uid = rawId.replace(/[^a-zA-Z0-9_-]/g, "");
  const c = VARIANTS[variant % VARIANTS.length];

  return (
    <svg
      viewBox="0 0 120 120"
      className={cn("h-full w-full", className)}
      aria-hidden
      focusable="false"
    >
      <defs>
        <clipPath id={`mii-clip-${uid}`}>
          <circle cx="60" cy="60" r="60" />
        </clipPath>
        <radialGradient id={`mii-bg-${uid}`} cx="50%" cy="28%" r="80%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#eaf6fb" />
          <stop offset="100%" stopColor="#cfe7f2" />
        </radialGradient>
        <linearGradient id={`mii-skin-${uid}`} x1="0" y1="0" x2="0.16" y2="1">
          <stop offset="0%" stopColor={c.light} />
          <stop offset="72%" stopColor={c.skin} />
          <stop offset="100%" stopColor={c.shade} />
        </linearGradient>
      </defs>

      <g clipPath={`url(#mii-clip-${uid})`}>
        <rect width="120" height="120" fill={`url(#mii-bg-${uid})`} />
        <circle cx="24" cy="24" r="34" fill="#ffffff" opacity="0.28" />
        <circle cx="98" cy="18" r="24" fill="#ffffff" opacity="0.2" />

        {/* neck and shoulders */}
        <path
          d="M50 84h20v14c0 5-4 9-9 9h-2c-5 0-9-4-9-9z"
          fill={c.shade}
        />
        <path
          d="M20 122c2-22 20-32 40-32s38 10 40 32z"
          fill={c.shirt}
        />
        <path
          d="M47 97c4 4 8.5 6 13 6s9-2 13-6l-4-4H51z"
          fill="#ffffff"
          opacity="0.9"
        />
        <path
          d="M20 122c2-22 20-32 40-32s38 10 40 32"
          fill="none"
          stroke="#000000"
          strokeOpacity="0.06"
          strokeWidth="2"
        />

        {/* ears */}
        <ellipse cx="26.5" cy="63" rx="7" ry="9" fill={c.skin} />
        <ellipse cx="93.5" cy="63" rx="7" ry="9" fill={c.skin} />
        <path
          d="M26 60c1.6 2.4 1.6 4.6 0 7"
          fill="none"
          stroke={c.shade}
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.75"
        />
        <path
          d="M94 60c-1.6 2.4-1.6 4.6 0 7"
          fill="none"
          stroke={c.shade}
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.75"
        />

        {/* head */}
        <ellipse
          cx="60"
          cy="58"
          rx="34"
          ry="38"
          fill={`url(#mii-skin-${uid})`}
        />
        <ellipse cx="45" cy="70" rx="8" ry="4.5" fill="#ffffff" opacity="0.14" />
        <ellipse cx="75" cy="70" rx="8" ry="4.5" fill="#ffffff" opacity="0.1" />

        {/* hair */}
        {c.style === "short" ? (
          <g fill={c.hair}>
            <path d="M26 53c0-25 14-36 34-36s34 11 34 35c-6-14-18-19-34-19s-28 5-34 20z" />
            <path d="M27 48c-2 8-2 15-1 21-3-6-4-14-2-21z" />
            <path d="M93 48c2 8 2 15 1 21 3-6 4-14 2-21z" />
          </g>
        ) : null}

        {c.style === "bob" ? (
          <g fill={c.hair}>
            <path d="M24 61c0-32 16-46 36-46s36 13 36 46v15c0 7-8 7-9-1l-1-20c-4-14-14-20-28-19-13 1-22 7-24 20l-1 20c-1 8-9 8-9 1z" />
            <path d="M24 62c4 6 6 12 6 20-4-5-6-12-6-20z" opacity="0.85" />
            <path d="M96 62c-4 6-6 12-6 20 4-5 6-12 6-20z" opacity="0.85" />
          </g>
        ) : null}

        {c.style === "curly" ? (
          <g fill={c.hair}>
            <circle cx="37" cy="30" r="13" />
            <circle cx="60" cy="21" r="15" />
            <circle cx="83" cy="30" r="13" />
            <path d="M28 52c2-22 16-30 32-30s30 8 32 30c-8-14-18-18-32-18s-24 4-32 18z" />
          </g>
        ) : null}

        {c.style === "buzz" ? (
          <g fill={c.hair}>
            <path d="M29 48c1-20 14-29 31-29s30 9 31 29c-8-10-18-14-31-14s-23 4-31 14z" />
          </g>
        ) : null}

        <path
          d="M43 28c8-7 19-9 29-5"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.22"
          strokeWidth="2.5"
          strokeLinecap="round"
        />

        {/* brows */}
        <path
          d="M41 50.5c3.6-2.4 7.8-2.6 11.4-.8"
          fill="none"
          stroke={c.hair}
          strokeWidth="2.3"
          strokeLinecap="round"
        />
        <path
          d="M67.6 49.7c3.6-1.8 7.8-1.6 11.4.8"
          fill="none"
          stroke={c.hair}
          strokeWidth="2.3"
          strokeLinecap="round"
        />

        {/* eyes */}
        <ellipse cx="47.6" cy="60.5" rx="5.5" ry="6.7" fill="#2f2620" />
        <ellipse cx="72.4" cy="60.5" rx="5.5" ry="6.7" fill="#2f2620" />
        <circle cx="49.5" cy="58" r="1.9" fill="#ffffff" />
        <circle cx="74.3" cy="58" r="1.9" fill="#ffffff" />
        <circle cx="46" cy="63.5" r="0.9" fill="#ffffff" opacity="0.55" />
        <circle cx="70.8" cy="63.5" r="0.9" fill="#ffffff" opacity="0.55" />

        {/* nose */}
        <path
          d="M60 63c2.4 3.6 2.2 6.4-1.2 7.6"
          fill="none"
          stroke={c.shade}
          strokeWidth="2.1"
          strokeLinecap="round"
        />

        {/* smile + blush */}
        <path
          d="M52 76.5c4.8 4.6 11.2 4.6 16 0"
          fill="none"
          stroke="#8d5849"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <ellipse cx="37" cy="71" rx="5.6" ry="3" fill="#ee9b8a" opacity="0.3" />
        <ellipse cx="83" cy="71" rx="5.6" ry="3" fill="#ee9b8a" opacity="0.3" />

        {c.glasses ? (
          <g
            fill="rgba(255,255,255,0.1)"
            stroke="#5a4a3e"
            strokeWidth="1.8"
            strokeLinejoin="round"
          >
            <rect x="37.5" y="51" width="20.5" height="17.5" rx="7" />
            <rect x="62" y="51" width="20.5" height="17.5" rx="7" />
            <path d="M58 58.5h4" fill="none" strokeLinecap="round" />
            <path
              d="M37.5 58.5l-6-1.2M82.5 58.5l6-1.2"
              fill="none"
              strokeLinecap="round"
            />
          </g>
        ) : null}
      </g>
    </svg>
  );
}
