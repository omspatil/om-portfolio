import Reveal from "./Reveal";
import { CERTIFICATIONS, EDUCATION } from "../data";

export default function CertEducation() {
  return (
    <section id="certifications" className="py-20 border-t border-line">
      <div className="max-w-5xl mx-auto px-7 sm:px-10">

        {/* Education */}
        <div className="grid sm:grid-cols-[180px_1fr] gap-10 sm:gap-16 mb-20">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-white">Education</span>
              <span className="text-white/40 text-lg">↳</span>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-8">
              {EDUCATION.map((e) => (
                <div key={e.title} className="border-b border-line pb-7 last:border-0 last:pb-0">
                  <div className="text-white text-[15px] font-medium mb-1">{e.title}</div>
                  <div className="text-muted text-[13px]">{e.sub}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Certifications */}
        <div className="grid sm:grid-cols-[180px_1fr] gap-10 sm:gap-16">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-white">Certs</span>
              <span className="text-white/40 text-lg">↳</span>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid sm:grid-cols-2 gap-4">
              {CERTIFICATIONS.map((c) => (
                <div key={c.title} className="border border-line px-5 py-4" style={{ borderRadius: "2px" }}>
                  <div className="text-white text-[14px] font-medium">{c.title}</div>
                  <div className="text-muted text-[12px] mt-1 font-mono">{c.issuer}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

      </div>
    </section>
  );
}
