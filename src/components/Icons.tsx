import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.25,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
};

export const Bag = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M5.4 8h13.2l-1 12H6.4L5.4 8Z" />
    <path d="M9 8V6.4a3 3 0 0 1 6 0V8" />
  </svg>
);

export const Search = (props: IconProps) => (
  <svg {...base} {...props}>
    <circle cx="10.8" cy="10.8" r="6.2" />
    <path d="m15.4 15.4 4.2 4.2" />
  </svg>
);

export const Close = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const ArrowRight = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M4 12h15.5" />
    <path d="m14 6.5 5.5 5.5L14 17.5" />
  </svg>
);

export const ArrowLeft = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M20 12H4.5" />
    <path d="M10 17.5 4.5 12 10 6.5" />
  </svg>
);

export const Plus = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const Minus = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M5 12h14" />
  </svg>
);

export const Check = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="m4.5 12.5 5 5L19.5 7" />
  </svg>
);

export const Star = ({
  filled = true,
  ...props
}: IconProps & { filled?: boolean }) => (
  <svg viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth={1} {...props}>
    <path d="M12 3.4l2.6 5.5 6 .83-4.4 4.2 1.08 6.07L12 17.1l-5.28 2.85L7.8 13.9 3.4 9.73l6-.83L12 3.4Z" />
  </svg>
);

export const Menu = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M3.5 7.5h17M3.5 12h17M3.5 16.5h17" />
  </svg>
);

export const Truck = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M2.75 6.75h10.5v9.5H2.75z" />
    <path d="M13.25 10.25h4l3 3v3h-7z" />
    <circle cx="6.5" cy="18" r="1.6" />
    <circle cx="16.5" cy="18" r="1.6" />
  </svg>
);

export const Ruler = (props: IconProps) => (
  <svg {...base} {...props}>
    <rect x="2.4" y="8.4" width="19.2" height="7.2" rx="1.2" transform="rotate(-8 12 12)" />
    <path d="M7 9.4v2.2M11 8.8V11.6M15 8.2v2.2M19 7.6v2.2" />
  </svg>
);

export const Shield = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M12 3.2 19 6v5.6c0 4-2.9 7.3-7 9.2-4.1-1.9-7-5.2-7-9.2V6l7-2.8Z" />
    <path d="m8.8 12 2.2 2.2 4.2-4.4" />
  </svg>
);

export const Sparkle = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
    <path d="M12 8.5 13.2 11l2.5 1-2.5 1-1.2 2.5L10.8 13l-2.5-1 2.5-1L12 8.5Z" />
  </svg>
);

export const Instagram = (props: IconProps) => (
  <svg {...base} {...props}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="4.6" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17" cy="7" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

export const Pinterest = (props: IconProps) => (
  <svg {...base} {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M9.6 20c.8-1.7 1.3-3.4 1.6-4.7" />
    <path d="M11.2 15.3c.4.4 1 .6 1.7.6 2.4 0 3.9-2 3.9-4.3 0-2.3-1.8-4-4.2-4-2.9 0-4.7 2-4.7 4.3 0 1 .3 1.9.9 2.4" />
  </svg>
);

export const Mail = (props: IconProps) => (
  <svg {...base} {...props}>
    <rect x="3" y="5.5" width="18" height="13" rx="1.6" />
    <path d="m3.6 6.6 8.4 6.2 8.4-6.2" />
  </svg>
);

export const Pin = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M12 21s6.5-5.4 6.5-10.2A6.5 6.5 0 0 0 5.5 10.8C5.5 15.6 12 21 12 21Z" />
    <circle cx="12" cy="10.4" r="2.3" />
  </svg>
);

export const Phone = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M6.5 3.8h3l1.4 3.6-2 1.4a10 10 0 0 0 4.5 4.5l1.4-2 3.6 1.4v3c0 .9-.7 1.6-1.6 1.6A13.7 13.7 0 0 1 4.9 5.4c0-.9.7-1.6 1.6-1.6Z" />
  </svg>
);

export const Filter = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M3.5 6.5h17M6.5 12h11M10 17.5h4" />
  </svg>
);

export const Chevron = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="m7 10 5 5 5-5" />
  </svg>
);

export const Heart = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M12 20s-7.2-4.3-7.2-9.2A4.1 4.1 0 0 1 12 8.2a4.1 4.1 0 0 1 7.2 2.6C19.2 15.7 12 20 12 20Z" />
  </svg>
);

export const Clock = (props: IconProps) => (
  <svg {...base} {...props}>
    <circle cx="12" cy="12" r="8.6" />
    <path d="M12 7.4V12l3.2 2" />
  </svg>
);

export const Palette = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M12 3.6a8.4 8.4 0 1 0 0 16.8c1.4 0 2-.9 2-1.8s-.6-1.6-.6-2.4c0-1 .8-1.7 1.9-1.7h1.5a2.6 2.6 0 0 0 2.6-2.6C19.4 6.6 16.1 3.6 12 3.6Z" />
    <circle cx="8.3" cy="10" r="1" fill="currentColor" stroke="none" />
    <circle cx="11.4" cy="7.6" r="1" fill="currentColor" stroke="none" />
    <circle cx="15" cy="9.2" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const Ruler2 = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M3.6 16.4 16.4 3.6l4 4L7.6 20.4z" />
    <path d="M7 13l1.6 1.6M10 10l1.6 1.6M13 7l1.6 1.6" />
  </svg>
);

export const Lock = (props: IconProps) => (
  <svg {...base} {...props}>
    <rect x="4.8" y="10.5" width="14.4" height="9.5" rx="1.8" />
    <path d="M8.4 10.5V8a3.6 3.6 0 0 1 7.2 0v2.5" />
  </svg>
);

export const Hammer = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="m13.6 6.4 4 4-2.2 2.2-4-4z" />
    <path d="M11.4 8.6 4.8 15.2a1.7 1.7 0 0 0 0 2.4l1.6 1.6a1.7 1.7 0 0 0 2.4 0l6.6-6.6" />
  </svg>
);
