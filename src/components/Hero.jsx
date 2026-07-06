import { motion } from "framer-motion";
import useTypewriter from "../hooks/useTypewriter";
import { ROLES } from "../data";

export default function Hero() {
  const typed = useTypewriter(ROLES);

  return (
    <section id="top" className="max-w-5xl mx-auto px-7 sm:px-10 pt-16 sm:pt-20 pb-28 sm:pb-44">
      <div className="flex flex-col sm:flex-row gap-8 sm:gap-12 items-start">

        {/* square portrait — smaller, left side */}
        <motion.div
          className="shrink-0 w-[155px] h-[155px] sm:w-[185px] sm:h-[185px]"
          whileHover={{ rotateX: -5, rotateY: 7, scale: 1.03 }}
          transition={{ type: "spring", stiffness: 180, damping: 14 }}
          style={{ perspective: 800 }}
        >
          <img
            src="/avatar.png"
            alt="Om Suhas Patil"
            className="w-full h-full object-cover object-top"
            style={{ borderRadius: "4px" }}
          />
        </motion.div>

        {/* right block: typewriter then big headline */}
        <div className="flex flex-col justify-start pt-0 sm:pt-1">
          {/* typewriter — same style as "Product Builder|" */}
          <p className="text-[15px] sm:text-[16px] text-white/65 mb-5 min-h-[22px] font-normal tracking-tight">
            {typed}
            <span className="inline-block w-[2px] h-[17px] bg-white/65 ml-[2px] align-middle animate-blink" />
          </p>

          {/* big two-line headline */}
          <h1 className="text-[36px] sm:text-[50px] lg:text-[56px] font-semibold leading-[1.1] tracking-[-0.025em]">
            <span className="text-white/35 font-normal block">Building reliable systems,</span>
            <span className="text-white font-semibold block">shipping full-stack code.</span>
          </h1>
        </div>

      </div>
    </section>
  );
}
