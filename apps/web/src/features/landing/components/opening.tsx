import { motionProps } from "@/lib/motion";
import { Hero } from "./hero";
import { Manifesto } from "./manifesto";

export function Opening() {
  return (
    <div className="group/opening relative bg-background" {...motionProps.scene("open")}>
      <Hero />
      <Manifesto />
    </div>
  );
}
