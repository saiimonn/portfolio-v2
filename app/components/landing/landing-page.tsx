"use client";

import type { CSSProperties, ReactNode } from "react";
import AsciiSpider from "../ascii-spider";
import ProjectIndex, { label } from "../project-index";
import SiteHeader from "../site/site-header";
import { experience } from "@/app/data/experience";
import { EMAIL, SOCIALS } from "@/app/data/site";

const NAME = "Saiimonn";
const links = [...SOCIALS.slice(0, 2), { name: "Email", url: `mailto:${EMAIL}` }];

// Desktop composition: header, project index + preview stage, giant name along the bottom
const LandingPage = ({ contributions }: { contributions?: ReactNode }) => {
  const job = experience.find((e) => e.current && e.org !== "University of San Carlos");

  return (
    <div className="relative w-full min-h-svh overflow-x-clip flex flex-col text-foreground">
      <div className="intro-fade">
        <SiteHeader />
      </div>

      <ProjectIndex
        top={
          <div className="intro-fade flex items-center justify-between gap-2">
            <p className="text-[clamp(1.25rem,6vw,1.75rem)] leading-tight font-medium tracking-tight lg:text-xl">
              Full-stack developer{" "}
              <span className="block text-base font-normal text-foreground/90 lg:inline lg:text-xl">based in Cebu, Philippines.</span>
            </p>
            <div className="flex size-[clamp(6rem,30vw,9rem)] shrink-0 items-center justify-center lg:hidden [&_pre]:text-foreground">
              <AsciiSpider cols={36} rows={22} />
            </div>
          </div>
        }
        bottom={
          <>
          {contributions && <div className="[@media(max-height:740px)]:hidden lg:[@media(max-height:820px)]:max-w-sm">{contributions}</div>}
          <div className="flex flex-wrap items-end justify-between gap-5 lg:gap-3 text-sm lg:max-[1350px]:text-[13px]">
            {job && (
              <p>
                <span className={`${label} block mb-1`}>Now</span>
                {job.role} <span className="text-foreground/80">at {job.org}</span>
              </p>
            )}
            <ul className="flex gap-5">
              {links.map((l) => (
                <li key={l.name}>
                  <a
                    href={l.url}
                    {...(l.url.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                    className="relative inline-flex min-h-11 items-center -my-3 underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground transition-colors"
                  >
                    {l.name} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
          </>
        }
      />

      {/* signature */}
      <div className="overflow-hidden px-3 min-[360px]:px-4 md:px-8">
        <h1
          aria-label="Saiimonn — Simon Gabriel Gementiza, web developer"
          className="flex justify-center font-bold uppercase leading-[0.8] tracking-tighter whitespace-nowrap text-[min(18.2vw,30svh)] lg:text-[min(18.8vw,30svh)] -ml-[0.04em]"
        >
          {NAME.split("").map((c, i) => (
            <span key={i} aria-hidden="true" className="intro-char inline-block" style={{ "--i": i } as CSSProperties}>
              {c}
            </span>
          ))}
        </h1>
      </div>
    </div>
  );
};

export default LandingPage;
