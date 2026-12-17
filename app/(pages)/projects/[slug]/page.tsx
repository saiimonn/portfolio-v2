import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/app/components/site/site-header";
import SiteFooter from "@/app/components/site/site-footer";
import { projects } from "@/app/data/projects";
import { caseStudies } from "@/app/data/case-studies";
import Carousel from "./carousel";
import { OPEN_GRAPH, PERSON_ID, SITE_URL, jsonLd } from "@/app/data/site";

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) => {
  const project = projects.find((p) => p.slug === slug);
  const study = caseStudies[slug];
  return project && study ? { project, study } : null;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.filter((p) => caseStudies[p.slug]).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = find((await params).slug);
  if (!found) return {};
  const { project } = found;
  const title = `${project.name} case study`;
  return {
    title,
    description: project.shortDesc,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      ...OPEN_GRAPH,
      type: "article",
      url: `/projects/${project.slug}`,
      title: `${title} | Simon Gabriel Gementiza`,
      description: project.shortDesc,
      images: project.img[0].src,
    },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const found = find((await params).slug);
  if (!found) notFound();
  const { project, study } = found;

  const index = projects.indexOf(project);
  const next = projects.slice(index + 1).concat(projects.slice(0, index)).find((p) => caseStudies[p.slug]);
  const link = project.siteLink ?? project.repoLink;

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${project.name} case study`,
    description: project.shortDesc,
    url: `${SITE_URL}/projects/${project.slug}`,
    image: `${SITE_URL}${project.img[0].src}`,
    author: { "@id": PERSON_ID },
    about: {
      "@type": "CreativeWork",
      name: project.name,
      url: link,
      keywords: project.stack.join(", "),
    },
  };

  return (
    <div className="min-h-svh text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(articleJsonLd) }}
      />
      <SiteHeader />

      <main className="px-6 sm:px-8 md:px-12 pt-9 md:pt-14 pb-24 md:pb-32">
        <Link
          href="/projects"
          className="relative inline-block py-3.5 -my-3.5 text-xs uppercase tracking-[0.2em] text-foreground/75 hover:text-foreground transition-colors"
        >
          ← All projects
        </Link>

        <h1 className="mt-5 text-[clamp(2.75rem,14vw,3.75rem)] sm:text-7xl md:text-8xl xl:text-9xl font-semibold tracking-tighter leading-[0.9]">
          {project.name}<span className="text-background">.</span>
        </h1>
        <p className="mt-4 max-w-3xl text-lg md:text-2xl leading-relaxed">
          {project.shortDesc}
        </p>

        <dl className="mt-7 grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-8 border-t border-foreground/20">
          {[
            { label: "Role", value: project.role },
            { label: "When", value: study.period },
            ...(study.release ? [{ label: "Release", value: study.release }] : []),
            { label: "Stack", value: project.stack.join(", ") },
          ].map((f) => (
            <div key={f.label} className={`min-w-0 border-b border-foreground/20 py-3 ${f.label === "Stack" && !study.release ? "col-span-2" : ""}`}>
              <dt className="text-[11px] uppercase tracking-[0.2em] text-foreground/75">{f.label}</dt>
              <dd className="mt-1 text-sm sm:text-base">{f.value}</dd>
            </div>
          ))}
        </dl>

        {link && (
          <Link
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block rounded-full py-3 px-6 font-medium bg-foreground text-background hover:bg-background hover:text-foreground transition-colors"
          >
            {project.siteLink ? "Visit the site ↗" : "View the repository ↗"}
          </Link>
        )}

        <Carousel images={project.img} name={project.name} />

        <div className="mt-12 md:mt-20 flex flex-col gap-12 md:gap-16">
          <section className="grid gap-6 lg:grid-cols-[1fr_minmax(0,42rem)] lg:gap-8">
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tighter lg:sticky lg:top-24 lg:self-start">
              My contribution
            </h2>
            <p className="max-w-2xl text-base md:text-lg leading-relaxed">{study.contribution}</p>
          </section>

          <section className="grid gap-6 lg:grid-cols-[1fr_minmax(0,42rem)] lg:gap-8">
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tighter lg:sticky lg:top-24 lg:self-start">
              The problem
            </h2>
            <div className="min-w-0 max-w-2xl flex flex-col gap-5 text-base md:text-lg leading-relaxed">
              {study.problem.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-[1fr_minmax(0,42rem)] lg:gap-8">
            <h2 className="text-3xl md:text-5xl font-semibold tracking-tighter lg:sticky lg:top-24 lg:self-start">
              How it works
            </h2>
            <ul className="min-w-0 max-w-2xl text-base md:text-lg leading-relaxed">
              {study.features.map((f) => (
                <li key={f.slice(0, 40)} className="border-t border-foreground/20 py-4">
                  {f}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {next && (
          <Link
            href={`/projects/${next.slug}`}
            className="mt-24 md:mt-32 block border-t border-foreground/20 pt-8 group"
          >
            <span className="text-[11px] uppercase tracking-[0.2em] text-foreground/75">Next case study</span>
            <span className="mt-2 flex text-[clamp(1.75rem,9vw,3rem)] md:text-7xl xl:text-8xl font-semibold tracking-tighter items-center gap-4 motion-safe:transition-transform duration-500 group-hover:translate-x-3 group-focus-visible:translate-x-3">
              {next.name} <span aria-hidden="true">→</span>
            </span>
          </Link>
        )}
      </main>

      <SiteFooter />
    </div>
  );
}
