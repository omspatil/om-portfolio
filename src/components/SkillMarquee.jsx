import { SKILLS } from "../data";

// Mirrors Paridhi's LogoMarquee exactly:
// two duplicate sets inside a track div, CSS handles the infinite scroll via a shift var.
export default function SkillMarquee() {
  return (
    <section aria-label="Technologies" className="border-t border-b border-line w-[900px] mx-auto">
      {/* screen-reader list */}
      <ul className="sr-only">
        {SKILLS.map((s) => <li key={s}>{s}</li>)}
      </ul>

      {/* visual marquee */}
      <div aria-hidden="true" className="overflow-hidden">
        <div className="flex w-max" style={{ animation: "marquee-slide 50s linear infinite" }}>
          {/* set 1 */}
          <div className="flex items-center">
            {SKILLS.map((s) => (
              <span
                key={s}
                className="whitespace-nowrap text-[13px] sm:text-[14px] font-sans px-10 py-[18px] inline-block"
                style={{ color: "#fff", opacity: 0.6 }}
              >
                {s}
              </span>
            ))}
          </div>
          {/* set 2 — aria-hidden duplicate for seamless loop */}
          <div className="flex items-center" aria-hidden="true">
            {SKILLS.map((s) => (
              <span
                key={s + "-2"}
                className="whitespace-nowrap text-[13px] sm:text-[14px] font-sans px-10 py-[18px] inline-block"
                style={{ color: "#fff", opacity: 0.6 }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee-slide {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
