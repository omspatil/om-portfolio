import { useState } from "react";
import Reveal from "./Reveal";
import { SOCIALS } from "../data";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard?.writeText(SOCIALS.email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="contact" className="py-20 border-t border-line">
      <div className="max-w-5xl mx-auto px-7 sm:px-10">
        <div className="grid sm:grid-cols-[180px_1fr] gap-10 sm:gap-16">

          <Reveal>
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-white">Contact</span>
              <span className="text-white/40 text-lg">↳</span>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="text-muted text-[15px] mb-6">
              Open to Software Engineer / Full Stack Developer roles — if you have something in mind, let's talk!
            </p>
            <div className="flex items-center gap-4 flex-wrap">
              <button
                onClick={copyEmail}
                data-hover
                className="inline-flex items-center gap-2.5 px-5 py-2.5 border border-white/25 text-white text-[13px] hover:bg-white hover:text-bg transition-colors"
                style={{ borderRadius: "2px" }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 7 10 7 10-7"/>
                </svg>
                {copied ? "Copied ✓" : "Copy email"}
              </button>
              <a
                href={SOCIALS.github}
                target="_blank"
                rel="noopener noreferrer"
                data-hover
                className="text-[13px] text-muted hover:text-white transition-colors"
              >
                GitHub ↗
              </a>
              <a
                href={SOCIALS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                data-hover
                className="text-[13px] text-muted hover:text-white transition-colors"
              >
                LinkedIn ↗
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
