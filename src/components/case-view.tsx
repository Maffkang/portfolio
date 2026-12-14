import { notFound } from "next/navigation";
import Link from "next/link";
import { ImageLightboxProvider, ZoomableImage } from "@/components/image-lightbox";
import { CaseHero } from "@/components/case-hero";
import { CaseIntro } from "@/components/case-intro";
import { CaseSolution } from "@/components/case-solution";
import { CaseServicesAccordion } from "@/components/case-services-accordion";
import { CaseResultBox } from "@/components/case-result-box";
import { CaseResultStats } from "@/components/case-result-stats";
import { CaseRoleResult } from "@/components/case-role-result";
import { CaseApproachResult } from "@/components/case-approach-result";
import { CasePortfolioAccordion } from "@/components/case-portfolio-accordion";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { BackButton } from "@/components/back-button";
import { CaseSectionNavigation } from "@/components/case-section-navigation";
import { getContent } from "@/data/cases";
import { localizedPath, ui, type Lang } from "@/lib/i18n";

export function CaseView({ lang, slug }: { lang: Lang; slug: string }) {
  const { cases, caseDetails } = getContent(lang);
  const item = cases.find((c) => c.slug === slug);
  if (!item) notFound();

  const detail = caseDetails[slug];
  const path = `/cases/${slug}`;

  return (
    <div className={`flex min-h-screen flex-col overflow-x-clip font-sans text-body ${detail?.navigation ? "bg-white" : "bg-surface"}`}>
      <SiteHeader lang={lang} path={path} />
      <ImageLightboxProvider>
      {detail ? (
        <main className="relative flex-1">
          <div className="pointer-events-none absolute inset-0 z-10">
            <div className={`mx-auto h-full w-full ${detail.navigation ? "max-w-[1440px] px-4 sm:px-10" : "max-w-[1360px] px-6 sm:px-10"} pt-10 lg:pt-16`}>
              <BackButton lang={lang} />
            </div>
          </div>
          <div className={`mx-auto flex w-full flex-col gap-18 pt-10 pb-36 lg:pt-16 ${detail.navigation ? "max-w-[1440px] px-4 sm:px-10" : "max-w-[1360px] px-6 sm:px-10"}`}>
            <CaseHero item={item} detail={detail} lang={lang} />
            {detail.navigation && detail.researchSections ? (
              <div className="mt-18 grid grid-cols-1 items-start gap-5 lg:grid-cols-[343px_minmax(0,1fr)] lg:gap-[104px]">
                <CaseSectionNavigation items={detail.navigation} lang={lang} />
                <div className="flex min-w-0 flex-col gap-14 lg:gap-[72px]">
                  {detail.researchSections.map((section) => (
                    <section key={section.id} id={section.id} className="scroll-mt-28 flex flex-col gap-6 lg:scroll-mt-36 lg:gap-8">
                      <h2 className="font-sans text-xl font-medium tracking-tight text-body lg:text-4xl">{section.title}</h2>
                      {section.paragraphs && (
                        <div className="flex flex-col gap-2 bg-[#fafafa] p-4">
                          {section.paragraphs.map((paragraph, index) => (
                            <p key={index} className="font-sans text-base leading-relaxed tracking-tight text-body/80">{paragraph}</p>
                          ))}
                        </div>
                      )}
                      {section.table && (
                        <div className="overflow-x-auto bg-[#fafafa] p-2 sm:p-4">
                          <table className="w-full min-w-[520px] table-fixed border-collapse text-left text-base tracking-tight text-body/85 sm:min-w-0">
                            <colgroup><col className="w-[42%]" /><col className="w-[58%]" /></colgroup>
                            <thead><tr className="border-b border-black/15"><th className="px-2 py-3 font-medium sm:px-3">{section.table.headers[0]}</th><th className="px-2 py-3 font-medium sm:px-3">{section.table.headers[1]}</th></tr></thead>
                            <tbody>{section.table.rows.map((row, index) => <tr key={index} className="border-b border-black/10 last:border-b-0"><th scope="row" className="px-2 py-3 align-top font-normal sm:px-3">{row.label}</th><td className="px-2 py-3 align-top sm:px-3">{row.description}</td></tr>)}</tbody>
                          </table>
                        </div>
                      )}
                      {section.items && (section.ordered ? (
                        <ol className="list-decimal space-y-2 bg-[#fafafa] py-4 pl-10 pr-4 text-base leading-relaxed tracking-tight text-body/80">
                          {section.items.map((entry, index) => <li key={index} className="pl-1">{entry.description}</li>)}
                        </ol>
                      ) : (
                        <div className="grid gap-3 sm:grid-cols-2">
                          {section.items.map((entry, index) => (
                            <article key={index} className="flex flex-col gap-2 bg-[#fafafa] p-4">
                              {entry.label && <h3 className="text-sm font-medium text-body">{entry.label}</h3>}
                              <p className="text-base leading-relaxed text-body/70">{entry.description}</p>
                            </article>
                          ))}
                        </div>
                      ))}
                      {section.image && (
                        <div className="relative w-full overflow-hidden bg-[#fafafa]" style={{ aspectRatio: `${section.image.width} / ${section.image.height}` }}>
                          <ZoomableImage src={section.image.src} alt="" fill sizes="(max-width: 1024px) 100vw, 900px" className="object-cover" />
                        </div>
                      )}
                    </section>
                  ))}
                  <div id="cycle-design" className="scroll-mt-28 lg:scroll-mt-36">
                    {detail.accordionItems && <CaseServicesAccordion heading={lang === "ru" ? "Дизайн обновленной версии" : "Updated design"} items={detail.accordionItems} tone="subtle" />}
                  </div>
                </div>
              </div>
            ) : (
              <>
            <CaseIntro heading={detail.introHeading} rows={detail.introRows} />
            {detail.solutionHeading &&
              detail.solutionParagraphs &&
              detail.solutionImage && (
                <CaseSolution
                  heading={detail.solutionHeading}
                  paragraphs={detail.solutionParagraphs}
                  image={detail.solutionImage}
                />
              )}
            {detail.roleResultSection && (
              <CaseRoleResult section={detail.roleResultSection} />
            )}
            {detail.approachResultSection && (
              <CaseApproachResult section={detail.approachResultSection} />
            )}
            {detail.accordionHeading && detail.accordionItems && (
              <CaseServicesAccordion
                heading={detail.accordionHeading}
                items={detail.accordionItems}
              />
            )}
            {detail.resultParagraphs && (
              <CaseResultBox paragraphs={detail.resultParagraphs} />
            )}
            {detail.resultStatsSection && (
              <CaseResultStats
                paragraph={detail.resultStatsSection.paragraph}
                stats={detail.resultStatsSection.stats}
              />
            )}
            {detail.portfolioSection && (
              <CasePortfolioAccordion section={detail.portfolioSection} />
            )}
              </>
            )}
          </div>
        </main>
      ) : (
        <main className="mx-auto flex w-full max-w-[1360px] flex-1 flex-col items-start gap-6 px-6 py-24 sm:px-10">
          <BackButton lang={lang} />
          <h1 className="font-sans text-2xl font-medium tracking-tight text-body lg:text-4xl">
            {item.title}
          </h1>
          <p className="font-sans text-sm tracking-tight text-body/80">
            {ui[lang].casePending}
          </p>
          <Link
            href={localizedPath(lang, "/")}
            className="font-sans text-sm text-main hover:underline"
          >
            {ui[lang].backToHome}
          </Link>
        </main>
      )}
      </ImageLightboxProvider>
      <SiteFooter lang={lang} />
    </div>
  );
}
