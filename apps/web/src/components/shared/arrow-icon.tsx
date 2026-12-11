interface ArrowIconProps {
  className?: string;
}

export function ArrowIcon({ className = "" }: ArrowIconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      className={`inline-block size-[0.8em] shrink-0 ${className}`}
    >
      <path d="M3 9 9 3M4 3h5v5" />
    </svg>
  );
}
