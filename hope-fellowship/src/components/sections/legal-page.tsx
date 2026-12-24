import type { ReactNode } from "react";
import { PageContainer } from "@/components/ui/layout-primitives";
import { SimplePageHero } from "@/components/sections/simple-page-hero";
import { siteConfig } from "@/config/site";

export const legalLinkClass =
  "font-semibold text-primary underline underline-offset-4 hover:no-underline";

interface LegalPageProps {
  title: string;
  description: string;
  lastUpdated: string;
  intro: ReactNode;
  children: ReactNode;
}

/** Shared layout for the privacy, terms and safeguarding pages. */
export function LegalPage({ title, description, lastUpdated, intro, children }: LegalPageProps) {
  return (
    <>
      <SimplePageHero eyebrow="Our policies" title={title} description={description} />
      <PageContainer className="py-14 sm:py-20">
        <div className="flex max-w-[42rem] flex-col gap-12 text-lg leading-relaxed">
          <div className="flex flex-col gap-4">
            {intro}
            <p className="text-base text-muted-text">Last updated: {lastUpdated}</p>
          </div>
          {children}
        </div>
      </PageContainer>
    </>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
      <div className="mt-4 flex flex-col gap-4 [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-2 [&_ul]:pl-6">
        {children}
      </div>
    </section>
  );
}

export function LegalExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={legalLinkClass}>
      {children}
    </a>
  );
}

export function LegalContact() {
  return (
    <address className="not-italic">
      {siteConfig.name}
      <br />
      {siteConfig.address}
      <br />
      <a href={`tel:+1${siteConfig.phone.replace(/\D/g, "")}`} className={legalLinkClass}>
        {siteConfig.phone}
      </a>
      <br />
      <a href={`mailto:${siteConfig.email}`} className={`${legalLinkClass} break-words`}>
        {siteConfig.email}
      </a>
    </address>
  );
}
