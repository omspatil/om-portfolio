import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { PROJECTS } from "../data";

export default function WorkGrid() {
  return (
    <section id="work" className="pt-16 pb-20">
      <div className="max-w-5xl mx-auto px-7 sm:px-10">

        {/* section label exactly like Paridhi's */}
        <Reveal>
          <div className="flex items-center gap-3 mb-14 pt-2">
            <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-white">
              Selected Works
            </span>
            <span className="text-white/40 text-lg">↳</span>
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-14">
          {PROJECTS.map((p, idx) => (
            <Reveal key={p.id} delay={idx * 0.07}>
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
                data-hover
              >
                {/* image frame */}
                <div
                  className="relative w-full overflow-hidden mb-5"
                  style={{ aspectRatio: "16/10", borderRadius: "3px", background: "#1c1c1b" }}
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  {/* hover overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 flex items-center justify-center transition-all duration-300">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white text-sm font-medium tracking-widest uppercase">
                      View Project ↗
                    </span>
                  </div>
                  {/* status badge */}
                  <span className="absolute top-3 left-3 text-[10px] font-mono uppercase tracking-widest px-2.5 py-1 bg-bg/80 text-white/70 backdrop-blur-sm border border-white/10">
                    {p.status}
                  </span>
                </div>

                {/* meta */}
                <h3 className="text-white text-[18px] font-semibold mb-3 tracking-[-0.01em]">
                  {p.name}
                </h3>
                <div className="flex flex-wrap gap-2 mb-3">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[12px] text-white/55 border border-white/20 px-3 py-1"
                      style={{ borderRadius: "2px" }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <p className="text-[14px] text-muted leading-relaxed">{p.desc}</p>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
