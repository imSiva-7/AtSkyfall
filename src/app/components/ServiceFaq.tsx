"use client";

import { useId, useState } from "react";

const QUESTIONS = [
  {
    question: "What kind of role are you looking for?",
    answer:
      "I'm looking for software development opportunities, particularly in full stack or front-end development, where I can contribute to a team and continue developing my technical skills.",
  },
  {
    question: "What technologies do you work with?",
    answer:
      "I work with React, Next.js, TypeScript, JavaScript, HTML, and CSS for interfaces, and Node.js, MongoDB, and REST APIs for application data. My internship experience also includes Git, GitHub, CI/CD, Python scripts, Docker, and Kubernetes.",
  },
  {
    question: "What is your education and project background?",
    answer:
      "I studied B.Sc. Computer Science at Loyola College from 2021 to 2024 and M.Sc. Information Technology at D.G. Vaishnav College from 2024 to 2026. My experience includes full stack internships at Aivida Healthcare Technologies (June–August 2026) and Weboin Technologies (October 2026–present), alongside freelance work on Magizh Dairy.",
  },
  {
    question: "Where have you completed internships?",
    answer:
      "I worked as a Full Stack Developer Intern at Aivida Healthcare Technologies in Chennai from June to August 2026, contributing to feature documentation and collaborating in an Agile/Scrum team with code reviews and automated testing. Since October 2026, I have been a Full Stack Developer Intern at Weboin Technologies in Chennai, building shared UI and React components with Next.js and working with CI/CD pipelines and UI/UX feedback.",
  },
  {
    question: "What have you built through freelance work?",
    answer:
      "My freelance experience includes Magizh Production, a dairy operations application covering production records, suppliers, customers, payments, and analytics. My portfolio also features the Magizh Dairy website, Nila Pure Oil storefront, and Dreamworks Design portfolio.",
  },
  {
    question: "Have you worked on projects with a team?",
    answer:
      "Yes. I worked on Carromel, Weboin, Aivida, Dupattastic, Max Gold, and Wipfin as part of a team. You can explore these in the team projects section, alongside my own projects.",
  },
  {
    question: "How can I contact you about an opportunity?",
    answer:
      "Email me at sivabxng@gmail.com or connect through the LinkedIn link in the contact section. Share the role and what your team is working on, and we can discuss how my background fits.",
  },
];

export default function ServiceFaq() {
  const [openItem, setOpenItem] = useState<number | null>(null);
  const faqId = useId();

  return (
    <div className="mt-20  border-black/15 pt-12 sm:mt-24 sm:pt-16">
      <div className="grid items-start gap-10 lg:grid-cols-[7fr_5fr] lg:gap-16">
        <div className="order-2 space-y-6 lg:order-1">
          {QUESTIONS.map((item, index) => {
            const expanded = openItem === index;
            const questionId = `${faqId}-question-${index}`;
            const answerId = `${faqId}-answer-${index}`;

            return (
              <div key={item.question}>
                <h4>
                  <button
                    id={questionId}
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={answerId}
                    onClick={() => setOpenItem(expanded ? null : index)}
                    className="group flex w-full items-start gap-3 text-left focus-visible:rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] sm:gap-4"
                  >
                    <span className="flex-1 rounded-3xl rounded-tl-md bg-[#111111] px-5 py-4 text-sm font-semibold leading-relaxed text-white transition-colors group-hover:bg-[#262626] sm:px-7 sm:py-5 sm:text-base">
                      {item.question}
                    </span>
                    <span
                      className={`mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors sm:h-11 sm:w-11 ${expanded ? "border-[var(--accent)] bg-[var(--accent)]" : "border-black/10 bg-[var(--background)] group-hover:border-[var(--accent)]"}`}
                      aria-hidden="true"
                    >
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path strokeLinecap="round" d="M4 12h16" />
                        <path strokeLinecap="round" d="M12 4v16" className="accordion-icon-line" style={{ transform: expanded ? "rotate(90deg)" : "rotate(0deg)", opacity: expanded ? 0 : 1 }} />
                      </svg>
                    </span>
                  </button>
                </h4>
                <div
                  id={answerId}
                  role="region"
                  aria-labelledby={questionId}
                  aria-hidden={!expanded}
                  inert={!expanded}
                  data-expanded={expanded}
                  className="accordion-panel"
                >
                  <div>
                  <div className="flex items-start gap-3 pt-4 sm:gap-4">
                    <span
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] text-xs font-extrabold sm:h-10 sm:w-10"
                      aria-hidden="true"
                    >
                      S
                    </span>
                    <p className="flex-1 rounded-3xl rounded-tl-md border border-black/10 bg-[var(--background)] px-5 py-5 text-sm leading-relaxed text-black/70 sm:px-7 sm:py-6">
                      {item.answer}
                    </p>
                  </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="order-1 lg:order-2 lg:sticky lg:top-28">
          <span className="mb-5 inline-block rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em]">
            For recruiters
          </span>
          <h3 className="mb-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Your questions.
            <br />
            <span className="text-[color:var(--accent-text)]">Answered.</span>
          </h3>
          <p className="max-w-sm text-sm leading-relaxed text-black/60 sm:text-base">
            A quick overview of my skills, education, projects, and the
            opportunities I&apos;m looking for.
          </p>
        </div>
      </div>
    </div>
  );
}
