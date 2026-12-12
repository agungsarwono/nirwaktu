import React from "react";

interface IconProps {
  className?: string;
}

const baseProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "square" as const,
  strokeLinejoin: "miter" as const,
  "aria-hidden": true as const,
};

export function CameraIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M3 7h4l2-2h6l2 2h4v12H3V7z" />
      <circle cx="12" cy="13" r="3.5" />
    </svg>
  );
}

export function UploadIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M12 16V4" />
      <path d="M7 9l5-5 5 5" />
      <path d="M4 17v3h16v-3" />
    </svg>
  );
}

export function SunIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" />
    </svg>
  );
}

export function MoonIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M19 14.5A7.5 7.5 0 0 1 9.5 5 7.5 7.5 0 1 0 19 14.5z" />
    </svg>
  );
}

export function RefreshIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M20 6v5h-5" />
      <path d="M4 12a8 8 0 0 1 14-5.3L20 11" />
      <path d="M4 18v-5h5" />
      <path d="M20 12a8 8 0 0 1-14 5.3L4 13" />
    </svg>
  );
}

export function DownloadIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M12 4v11" />
      <path d="M7 11l5 5 5-5" />
      <path d="M4 19h16" />
    </svg>
  );
}

export function TrashIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M4 6h16" />
      <path d="M9 6V4h6v2" />
      <path d="M6 6l1 14h10l1-14" />
    </svg>
  );
}

export function RotateCwIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M20 5v5h-5" />
      <path d="M19.5 10A8 8 0 1 0 17.6 17.6" />
    </svg>
  );
}

export function RotateCcwIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M4 5v5h5" />
      <path d="M4.5 10A8 8 0 1 1 6.4 17.6" />
    </svg>
  );
}

export function MenuIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M3 6h18M3 12h18M3 18h18" />
    </svg>
  );
}

export function CloseIcon({ className = "w-5 h-5" }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M5 5l14 14M19 5L5 19" />
    </svg>
  );
}

export function VolumeOnIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M4 9h4l5-4v14l-5-4H4V9z" />
      <path d="M17 9a4 4 0 0 1 0 6" />
    </svg>
  );
}

export function VolumeOffIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M4 9h4l5-4v14l-5-4H4V9z" />
      <path d="M17 9l4 6M21 9l-4 6" />
    </svg>
  );
}

export function FlipIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M12 4v16" />
      <path d="M4 8l5 4-5 4V8z" />
      <path d="M20 8l-5 4 5 4V8z" />
    </svg>
  );
}

export function PlusIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function MinusIcon({ className = "w-4 h-4" }: IconProps) {
  return (
    <svg {...baseProps} className={className}>
      <path d="M5 12h14" />
    </svg>
  );
}
