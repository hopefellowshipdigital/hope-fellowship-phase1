import { PrimaryButton } from "@/components/ui/buttons";
import { PhotoSlot } from "@/components/ui/photo-slot";
import { homepageImages } from "@/data/homepage-images";

export function WelcomeStory() {
  return (
    <section
      className="open-section grid items-center gap-[clamp(2.25rem,5vw,5rem)] lg:grid-cols-[1fr_1.15fr]"
      aria-labelledby="welcome-heading"
    >
      <div>
        <h2 id="welcome-heading" className="display-heading">
          More than a service. A place to belong.
        </h2>
        <p className="mt-6 max-w-[34em] text-lg md:text-xl">
          Whether you&apos;re exploring faith for the first time or looking for a new church home,
          there&apos;s a seat for you at Hope Fellowship. No pressure. Just people glad you&apos;re
          here.
        </p>
        <PrimaryButton href="#first-sunday" className="mt-8 bg-primary px-7 py-4 text-white hover:bg-primary-dark">
          I&apos;m new here
        </PrimaryButton>
      </div>

      <div className="grid grid-cols-[1.35fr_1fr] items-center gap-[clamp(0.625rem,1.2vw,1.125rem)]">
        <PhotoSlot
          {...homepageImages.welcomeLarge}
          className="aspect-[4/5] rounded-[1.75rem]"
          sizes="(min-width: 1024px) 30vw, 55vw"
        />
        <div className="grid gap-[clamp(0.625rem,1.2vw,1.125rem)]">
          <PhotoSlot
            {...homepageImages.welcomeCandidOne}
            className="aspect-square rounded-[1.75rem]"
            sizes="(min-width: 1024px) 22vw, 42vw"
          />
          <PhotoSlot
            {...homepageImages.welcomeCandidTwo}
            className="aspect-[4/5] rounded-[1.75rem]"
            sizes="(min-width: 1024px) 22vw, 42vw"
          />
        </div>
      </div>
    </section>
  );
}
