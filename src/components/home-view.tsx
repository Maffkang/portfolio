import { Hero } from "@/components/hero";
import { HomeCases } from "@/components/home-cases";
import { MobileCharacter } from "@/components/mobile-character";
import { NewCasePopup } from "@/components/new-case-popup";
import { PinnedCharacter } from "@/components/pinned-character";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getContent } from "@/data/cases";
import type { Lang } from "@/lib/i18n";

export function HomeView({ lang }: { lang: Lang }) {
  const { cases, profile } = getContent(lang);

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-surface font-sans text-body">
      <SiteHeader lang={lang} path="/">
        <NewCasePopup lang={lang} />
      </SiteHeader>
      <main className="mx-auto w-full max-w-[1360px] flex-1 px-4 pb-24 sm:px-10">
        <div className="grid lg:grid-cols-[739px_1fr] lg:gap-8">
          <div className="flex flex-col gap-[72px] pt-10 lg:pt-16">
            <Hero lang={lang} />

            <MobileCharacter />

            <section className="flex max-w-[705px] flex-col gap-6 bg-white p-4 sm:p-8">
              <div className="flex min-w-0 flex-1 flex-col gap-4">
                <h2 className="font-sans text-xl font-medium tracking-tight text-body">
                  {profile.greeting}
                </h2>
                <p className="font-sans text-sm leading-relaxed tracking-tight text-body/80 sm:hidden">
                  {profile.mobileBio}
                </p>
                <p className="hidden font-sans text-sm leading-relaxed tracking-tight text-body/80 sm:block">
                  {profile.bio}
                </p>
              </div>
            </section>

            <HomeCases cases={cases} lang={lang} />
          </div>

          <div className="relative hidden lg:block">
            <PinnedCharacter />
          </div>
        </div>
      </main>
      <SiteFooter lang={lang} />
    </div>
  );
}
