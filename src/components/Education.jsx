import Reveal from "./Reveal";
import { EDUCATION } from "../data";

export default function Education() {
  return (
    <section id="education" className="py-20 sm:py-24 border-t border-line">
      <div className="max-w-5xl mx-auto px-6 sm:px-7">
        <Reveal>
          <div className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.08em] uppercase text-accent mb-9">
            <span className="text-muted">//</span> Education
          </div>
        </Reveal>

        <Reveal className="border-l border-line pl-6 max-w-xl">
          {EDUCATION.map((e, i) => (
            <div key={e.title} className={`relative ${i !== EDUCATION.length - 1 ? "pb-7" : ""}`}>
              <span className="absolute -left-[29px] top-1 w-[9px] h-[9px] rounded-full bg-accent ring-4 ring-bg" />
              <div className="font-bold text-[14.5px]">{e.title}</div>
              <div className="text-muted text-[13px] mt-0.5">{e.sub}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
