import { landingCopy } from "../copy";

export function Hero() {
  const [first, second] = landingCopy.wordmark;
  return (
    <section className="grid min-h-dvh grid-cols-12 grid-rows-[auto_auto_1fr_auto] gap-x-4 px-4 py-6 md:grid-rows-[auto_1fr_auto] md:px-8">
      <p className="col-span-12 font-mono text-xs tracking-widest text-muted uppercase md:col-span-6">
        {landingCopy.season}
      </p>
      <ul className="col-span-12 mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs tracking-widest text-muted uppercase md:col-span-6 md:mt-0 md:justify-end">
        {landingCopy.categories.map((category) => (
          <li key={category}>{category}</li>
        ))}
      </ul>
      <h1 className="col-span-12 self-end text-[min(22vw,30dvh)] leading-[0.8] font-semibold tracking-tighter uppercase">
        <span className="block">{first}</span>
        <span className="block text-right">{second}</span>
      </h1>
      <div className="col-span-12 mt-6 grid grid-cols-12 gap-x-4 border-t pt-4">
        <p className="col-span-12 text-2xl leading-tight md:col-span-6 md:text-4xl">
          {landingCopy.line}
          <em className="ml-[0.25em] font-serif text-accent">{landingCopy.lineAccent}</em>
        </p>
        <p className="col-span-12 mt-4 self-end font-mono text-xs tracking-widest text-muted uppercase md:col-span-6 md:mt-0 md:text-right">
          {landingCopy.opening}
        </p>
      </div>
    </section>
  );
}
