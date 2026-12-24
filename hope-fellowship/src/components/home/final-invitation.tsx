import { PrimaryButton } from "@/components/ui/buttons";

interface FinalInvitationProps {
  heading?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

/**
 * FinalInvitation — the homepage's approved closing section. Every prop
 * defaults to the exact approved homepage copy/links, so using this
 * component elsewhere with no props renders identically; other pages can
 * override the copy/CTAs to avoid redundancy (e.g. not offering "Plan
 * Your Visit" on the page that already is Plan Your Visit).
 */
export function FinalInvitation({
  heading = "There is a place for you here.",
  description = "Whether you're joining us in person or online, we would love to connect with you.",
  primaryLabel = "Plan your visit",
  primaryHref = "/plan-your-visit",
  secondaryLabel = "Connect with us",
  secondaryHref = "/connect",
}: FinalInvitationProps) {
  return (
    <div className="panel-gutter pb-[clamp(0.625rem,1.6vw,1.5rem)]">
      <section
        className="panel bg-accent !py-[clamp(3.5rem,8vw,7.5rem)] text-midnight"
        aria-labelledby="final-invitation-heading"
      >
        <h2
          id="final-invitation-heading"
          className="max-w-[12em] text-[clamp(3rem,7.4vw,7rem)] font-extrabold leading-[0.92] tracking-[-0.035em]"
        >
          {heading}
        </h2>
        {description && <p className="mt-6 max-w-[34em] text-lg font-medium md:text-xl">{description}</p>}
        <div className="mt-9 flex flex-wrap gap-3">
          <PrimaryButton href={primaryHref} className="bg-midnight px-7 py-4 text-white hover:bg-primary">
            {primaryLabel}
          </PrimaryButton>
          <PrimaryButton href={secondaryHref} className="bg-white px-7 py-4 text-midnight hover:bg-sand">
            {secondaryLabel}
          </PrimaryButton>
        </div>
      </section>
    </div>
  );
}
