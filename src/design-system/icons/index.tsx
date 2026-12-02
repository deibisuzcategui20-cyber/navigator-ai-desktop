import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function frame({ size = 18, ...rest }: IconProps) {
  return { width: size, height: size, viewBox: "0 0 24 24", ...rest };
}

export function Sparkle(props: IconProps) {
  return (
    <svg {...frame(props)} fill="none">
      <g fill="currentColor" stroke="none">
        <path d="M12 3.5c.5 3 2 4.5 5 5-3 .5-4.5 2-5 5-.5-3-2-4.5-5-5 3-.5 4.5-2 5-5Z" />
        <path d="M19 15c.3 1.6 1.1 2.4 2.7 2.7-1.6.3-2.4 1.1-2.7 2.7-.3-1.6-1.1-2.4-2.7-2.7 1.6-.3 2.4-1.1 2.7-2.7Z" />
      </g>
    </svg>
  );
}

export function Home(props: IconProps) {
  return (
    <svg {...frame(props)} fill="none">
      <g stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 11.5 12 4l8 7.5" />
        <path d="M6 10v9h12v-9" />
        <path d="M10 19v-5h4v5" />
      </g>
    </svg>
  );
}

export function List(props: IconProps) {
  return (
    <svg {...frame(props)} fill="none">
      <g stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4.5" width="16" height="4.2" rx="1" />
        <rect x="4" y="10.9" width="16" height="4.2" rx="1" />
        <rect x="4" y="17.3" width="16" height="2.7" rx="1" />
      </g>
    </svg>
  );
}

export function Clock(props: IconProps) {
  return (
    <svg {...frame(props)} fill="none">
      <g stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="8.2" />
        <path d="M12 7.5V12l3.2 2" />
      </g>
    </svg>
  );
}

export function Search(props: IconProps) {
  return (
    <svg {...frame(props)} fill="none">
      <g stroke="currentColor" strokeWidth={1.75} strokeLinecap="round">
        <circle cx="10.8" cy="10.8" r="6.3" />
        <path d="m19.5 19.5-4-4" />
      </g>
    </svg>
  );
}

export function Compass(props: IconProps) {
  return (
    <svg {...frame(props)} fill="none">
      <g stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="8.5" />
        <path d="m14.8 9.2-1.6 4.4-4.4 1.6 1.6-4.4Z" />
      </g>
    </svg>
  );
}

export function Folder(props: IconProps) {
  return (
    <svg {...frame(props)} fill="none">
      <path
        d="M4 6.5A1.5 1.5 0 0 1 5.5 5h4l1.6 2H18.5A1.5 1.5 0 0 1 20 8.5v9A1.5 1.5 0 0 1 18.5 19h-13A1.5 1.5 0 0 1 4 17.5Z"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ImageIcon(props: IconProps) {
  return (
    <svg {...frame(props)} fill="none">
      <g stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4.8" width="16" height="14.4" rx="1.6" />
        <circle cx="9" cy="10" r="1.6" />
        <path d="m5.5 17.5 4.8-5 3 3.1 2.4-2.6 3.8 4.5" />
      </g>
    </svg>
  );
}

export function X(props: IconProps) {
  return (
    <svg {...frame(props)} fill="none">
      <path
        d="m5.5 5.5 13 13M18.5 5.5l-13 13"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function External(props: IconProps) {
  return (
    <svg {...frame(props)} fill="none">
      <g stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 6H5.8A1.8 1.8 0 0 0 4 7.8v10.4A1.8 1.8 0 0 0 5.8 20h10.4A1.8 1.8 0 0 0 18 18.2V15" />
        <path d="M13 4h7v7" />
        <path d="M20 4 11 13" />
      </g>
    </svg>
  );
}

export function Rocket(props: IconProps) {
  return (
    <svg {...frame(props)} fill="none">
      <g stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3c3 1.5 4.5 4.8 4.2 9.3l-2.4 2.4-3.6-3.6L12.6 8.7C8.1 8.4 4.8 9.9 3.3 12.9" />
        <path d="M9.4 15.6 6 15l-.6 3.4 3.4-.6" />
        <circle cx="14.2" cy="9.8" r="1.2" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}

export function Gear(props: IconProps) {
  return (
    <svg {...frame(props)} fill="none">
      <g stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="2.9" />
        <path d="M12 3.6v2.3M12 18.1v2.3M20.4 12h-2.3M5.9 12H3.6M17.7 6.3l-1.6 1.6M7.9 16.1l-1.6 1.6M17.7 17.7l-1.6-1.6M7.9 7.9 6.3 6.3" />
      </g>
    </svg>
  );
}
