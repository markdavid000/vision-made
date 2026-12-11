import { motionProps } from "@/lib/motion";

interface ScrambleTextProps {
  children: string;
}

export function ScrambleText({ children }: ScrambleTextProps) {
  return (
    <>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true" {...motionProps.scramble}>
        {children}
      </span>
    </>
  );
}
