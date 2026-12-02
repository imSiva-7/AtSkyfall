"use client";

import { useRef } from "react";
import Image from "next/image";
import { SKILL_LOGOS } from "./skillLogos";
import useSectionVisibility from "./useSectionVisibility";

export default function Awards() {
  const marqueeRef = useRef<HTMLDivElement>(null);
  useSectionVisibility(marqueeRef);

  return (
    <section aria-label="Skills and tech stack" className="overflow-hidden py-8 sm:py-12">
      <div ref={marqueeRef} className="skill-logo-viewport">
        <div className="skill-logo-strip flex w-max">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1 ? true : undefined} className={`flex shrink-0 items-center ${copy === 1 ? "skill-logo-copy" : ""}`}>
              {SKILL_LOGOS.map((skill) => (
                <li key={skill.id} className="flex h-16 w-24 shrink-0 items-center justify-center sm:h-20 sm:w-32">
                  <Image
                    src={skill.src}
                    alt={copy === 0 ? skill.label : ""}
                    width={48}
                    height={48}
                    className={`h-9 w-9 object-contain sm:h-12 sm:w-12 ${skill.id === "nextjs" || skill.id === "wix" ? "brightness-0" : ""}`}
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <style jsx global>{`
        .skill-logo-strip { animation: skill-logo-scroll 35s linear infinite paused; }
        .skill-logo-viewport[data-visible="true"] .skill-logo-strip { animation-play-state: running; }
        @keyframes skill-logo-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .skill-logo-strip { animation: none; width: 100%; }
          .skill-logo-strip > ul { flex-wrap: wrap; justify-content: center; }
          .skill-logo-copy { display: none; }
        }
      `}</style>
    </section>
  );
}
