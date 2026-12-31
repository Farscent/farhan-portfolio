import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { projects } from "@/data/projects";
import { getSiteUrl, profile } from "@/data/profile";
import { ProjectVisual } from "@/components/project-visual";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return {
    title: project.fullTitle ?? project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: {
      title: project.fullTitle ?? project.title,
      description: project.summary,
      url: `/projects/${slug}`,
    },
  };
}
export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const nextProject =
    projects[(projects.indexOf(project) + 1) % projects.length];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.fullTitle ?? project.title,
    description: project.summary,
    url: `${getSiteUrl()}/projects/${project.slug}`,
    author: project.contributors?.map(name => ({ "@type": "Person", name })) ?? { "@type": "Person", name: profile.name },
    codeRepository: project.repositoryUrl,
    keywords: project.technologies.join(", "),
  };
  return (
    <main className="project-page container" id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div id="top" />
      <Link href="/#work" className="back-link">
        <ArrowLeft size={16} /> Back to selected work
      </Link>
      <div className="case-header">
        <p className="eyebrow">{project.category} / {project.secondaryFocus}</p>
        <h1>
          {project.fullTitle ?? project.title}
          <span className="blue">.</span>
        </h1>
        {project.subtitle && <p className="project-subtitle">{project.subtitle}</p>}
        <p className="case-summary">{project.summary}</p>
        <div className="case-header-bottom">
          <span className="case-status">
            <span className="tiny-dot" />
            {project.status}
          </span>
          <div className="case-actions">
            <a
              className="button button-primary"
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={17} /> View repository <ArrowUpRight size={16} />
            </a>
            {project.demoUrl && (
              <a
                className="button button-outline"
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Live dashboard <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </div>
      </div>
      <ProjectVisual variant={project.image} large />
      <div className="case-content">
        <aside className="case-aside">
          <p className="eyebrow">In this project</p>
          <nav aria-label="Case study sections">
            {[
              "Overview",
              "Problem",
              "Approach",
              "Architecture",
              "Outcomes",
            ].map((label) => (
              <a key={label} href={`#${label.toLowerCase()}`}>
                {label}
              </a>
            ))}
          </nav>
          <p className="eyebrow">Toolkit</p>
          <div className="tech-list">
            {project.technologies.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </aside>
        <div className="case-narrative">
          <section id="overview">
            <p className="eyebrow">01. Overview</p>
            <h2>{project.eyebrow}</h2>
            <p>{project.overview ?? project.summary}</p>
            <p className="case-context">{project.status}</p>
            {project.contributors && <p>Team contributors: {project.contributors.join(", ")}.</p>}
          </section>
          <section id="problem">
            <p className="eyebrow">02. The problem</p>
            <h2>The problem</h2>
            <p>{project.problem}</p>
          </section>
          <section id="approach">
            <p className="eyebrow">03. The approach</p>
            <h2>The approach</h2>
            <ol className="approach-list">
              {project.approach.map((step, i) => (
                <li key={step}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
          </section>
          <section id="architecture">
            <p className="eyebrow">04. Technical architecture</p>
            <h2>Technical architecture</h2>
            <ol className="architecture-notes">
              {project.architecture.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>
          <section id="outcomes">
            <p className="eyebrow">05. Outcomes & reflection</p>
            <h2>Results and limitations</h2>
            <p>{project.outcome}</p>
            {project.predictedStandings && (
              <div className="prediction-results">
                <h3>Predicted top five</h3>
                <p>Estimated championship points over 24 assumed race weekends, rounded to the nearest point.</p>
                <ol className="prediction-bars">
                  {project.predictedStandings.slice(0, 5).map((driver) => (
                    <li key={driver.driver}>
                      <div><span>{driver.driver} <small>{driver.constructor}</small></span><strong>{Math.round(driver.points)}</strong></div>
                      <span className="prediction-track" aria-hidden="true">
                        <span style={{ width: `${driver.points / project.predictedStandings![0].points * 100}%` }} />
                      </span>
                    </li>
                  ))}
                </ol>
                <details className="prediction-table">
                  <summary>Full predicted standings ({project.predictedStandings.length} drivers)</summary>
                  <table>
                    <caption>Saved model estimates, rounded to two decimal places</caption>
                    <thead><tr><th scope="col">Pos.</th><th scope="col">Driver</th><th scope="col">Constructor</th><th scope="col">Points</th></tr></thead>
                    <tbody>
                      {project.predictedStandings.map((driver, index) => (
                        <tr key={driver.driver}><td>{index + 1}</td><th scope="row">{driver.driver}</th><td>{driver.constructor}</td><td>{driver.points.toFixed(2)}</td></tr>
                      ))}
                    </tbody>
                  </table>
                </details>
                <a className="source-note" href={`${project.repositoryUrl}/blob/main/2027_WDC_Prediction.csv`} target="_blank" rel="noopener noreferrer">Source: saved prediction CSV <ArrowUpRight size={14} /></a>
              </div>
            )}
            <div className="limitations">
              <h3>Scope & limitations</h3>
              <p>{project.limitations}</p>
            </div>
          </section>

        </div>
      </div>
      <Link className="next-project" href={`/projects/${nextProject.slug}`}>
        <div>
          <span className="eyebrow">Keep exploring</span>
          <h2>{nextProject.title}</h2>
        </div>
        <ArrowUpRight size={34} />
      </Link>
    </main>
  );
}
