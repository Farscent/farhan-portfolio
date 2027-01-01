import { GridIllustration, ShrineIllustration } from "./interest-illustrations";
import { interests } from "@/data/interests";
import { Reveal, SectionHeading } from "./ui";

export function BeyondCode() {
  return (
    <section id="beyond-code" className="section beyond-section">
      <div className="container">
        <SectionHeading
          title="Beyond the Code"
          description="Away from my notebooks, you'll usually find me watching anime, following Formula 1, or learning about cars."
        />
        <div className="interest-grid">
          {interests.map((interest, index) => (
            <Reveal key={interest.id} delay={index * 0.08}>
              <article className={`interest-card interest-${interest.id}`}>
                <Reveal className="interest-illustration" kind="image">
                  {interest.id === "anime" ? <ShrineIllustration /> : <GridIllustration />}
                </Reveal>
                <div className="interest-copy">
                  <h3>{interest.title}</h3>
                  <p>{interest.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
