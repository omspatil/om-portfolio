import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="py-20 border-t border-line">
      <div className="max-w-5xl mx-auto px-7 sm:px-10">
        <div className="grid sm:grid-cols-[180px_1fr] gap-10 sm:gap-16">

          <Reveal>
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-white">About</span>
              <span className="text-white/40 text-lg">↳</span>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="space-y-5 text-[15px] text-muted leading-relaxed">
            <p>
              I'm an entry-level Software Engineer and Full Stack Developer with a B.E. in
              Computer Science, currently pursuing PG-DAC at{" "}
              <span className="text-white border-b border-white/30">CDAC SMVITA, Mumbai</span>.
            </p>
            <p>
              My stack spans Java, Spring Boot, React.js, and Python/Django, with hands-on REST
              API design, MySQL, and Angular front-end integration through internships at{" "}
              <span className="text-white border-b border-white/30">The Kiran Academy</span> and{" "}
              <span className="text-white border-b border-white/30">ShadowFox</span>.
            </p>
            <p>
              I have a background in{" "}
              <span className="text-white border-b border-white/30">Computer Science from CSMSS Chh. Shahu College of Engineering</span>,
              which means I care as much about how things work as how they're built.
            </p>
            <p>
              Currently building <strong className="text-white">FLEEMAN</strong> — a full-stack
              vehicle fleet and rental management system.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
