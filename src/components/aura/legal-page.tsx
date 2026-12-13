import { Footer } from "./footer";
import { CONTAINER, SectionHeading } from "./section-heading";
import { SiteNav } from "./site-nav";

export type LegalSection = {
  title: string;
  paragraphs: readonly string[];
};

export function LegalPage({
  eyebrow,
  title,
  intro,
  sections,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  sections: readonly LegalSection[];
}) {
  return (
    <>
      <SiteNav forceSolid />
      <main className="pb-16 pt-28 md:pb-24 md:pt-36">
        <div className={`${CONTAINER} max-w-4xl`}>
          <SectionHeading eyebrow={eyebrow} title={title} className="reveal">
            {intro}
          </SectionHeading>
          <div className="mt-10 flex flex-col gap-8 md:mt-14">
            {sections.map((section) => (
              <section key={section.title} className="reveal border-t border-border pt-8">
                <h2 className="type-title text-foreground">{section.title}</h2>
                <div className="mt-4 flex flex-col gap-4">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="type-body text-muted-foreground">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
