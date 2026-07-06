// import { SOCIALS } from "../data";

// export default function Footer() {
//   return (
//     <footer className="border-t border-line">
//       <div className="max-w-5xl mx-auto px-7 sm:px-10 py-12">
//         <div className="flex flex-col sm:flex-row justify-between gap-10">

//           {/* brand */}
//           <a href="#top" className="text-white font-bold text-[15px] tracking-tight self-start">
//             Om Suhas Patil
//           </a>

//           {/* columns */}
//           <div className="flex gap-16">
//             <div>
//               <div className="text-[10px] font-mono tracking-[0.2em] uppercase text-white mb-5">Navigate</div>
//               <ul className="space-y-3">
//                 {[
//                   { label: "Work", href: "#work" },
//                   { label: "About", href: "#about" },
//                   { label: "Resume", href: "/Om_Patil_Resume.pdf" },
//                 ].map((l) => (
//                   <li key={l.label}>
//                     <a href={l.href} className="text-[14px] text-muted hover:text-white transition-colors underline underline-offset-4 decoration-white/20">
//                       {l.label}
//                     </a>
//                   </li>
//                 ))}
//               </ul>
//             </div>

//             <div>
//               <div className="text-[10px] font-mono tracking-[0.2em] uppercase text-white mb-5">Connect</div>
//               <ul className="space-y-3">
//                 {[
//                   { label: "GitHub", href: SOCIALS.github },
//                   { label: "LinkedIn", href: SOCIALS.linkedin },
//                   { label: "Email", href: `mailto:${SOCIALS.email}` },
//                 ].map((l) => (
//                   <li key={l.label}>
//                     <a href={l.href} target="_blank" rel="noopener noreferrer"
//                       className="text-[14px] text-muted hover:text-white transition-colors underline underline-offset-4 decoration-white/20">
//                       {l.label}
//                     </a>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </div>
//         </div>

//         <p className="text-muted text-[12px] font-mono mt-12 text-right">
//           @om suhas patil {new Date().getFullYear()}
//         </p>
//       </div>
//     </footer>
//   );
// }


import { SOCIALS } from "../data";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="max-w-5xl mx-auto px-7 sm:px-10 py-12">
        <div className="flex flex-col sm:flex-row justify-between gap-10">

          {/* brand */}
          <a href="#top" className="text-white font-bold text-[15px] tracking-tight self-start">
            Om Suhas Patil
          </a>

          {/* columns */}
          <div className="flex gap-16">
            <div>
              <div className="text-[10px] font-mono tracking-[0.2em] uppercase text-white mb-5">Navigate</div>
              <ul className="space-y-3">
                {[
                  { label: "Work", href: "#work" },
                  { label: "About", href: "#about" },
                  { label: "Resume", href: "/Om_Patil_Resume.pdf" },
                ].map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="text-[14px] text-muted hover:text-white transition-colors underline underline-offset-4 decoration-white/20">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="text-[10px] font-mono tracking-[0.2em] uppercase text-white mb-5">Connect</div>
              <ul className="space-y-3">
                {[
                  { label: "GitHub", href: SOCIALS.github },
                  { label: "LinkedIn", href: SOCIALS.linkedin },
                  { label: "Email", href: `mailto:${SOCIALS.email}`, isEmail: true },
                ].map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      {...(!l.isEmail && { target: "_blank", rel: "noopener noreferrer" })}
                      className="text-[14px] text-muted hover:text-white transition-colors underline underline-offset-4 decoration-white/20"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <p className="text-muted text-[12px] font-mono mt-12 text-right">
          @om suhas patil {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}