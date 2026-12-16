interface RollTextProps {
  children: string;
}

const LINE =
  "block transition-transform duration-500 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover:-translate-y-full group-focus-visible:-translate-y-full motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 motion-reduce:group-focus-visible:translate-y-0";

export function RollText({ children }: RollTextProps) {
  return (
    <span className="relative inline-block overflow-hidden align-bottom">
      <span className={LINE}>{children}</span>
      <span aria-hidden="true" className={`absolute top-full left-0 ${LINE}`}>
        {children}
      </span>
    </span>
  );
}
