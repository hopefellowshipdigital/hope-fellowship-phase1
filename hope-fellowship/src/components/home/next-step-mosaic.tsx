import Link from "next/link";
import { PhotoSlot } from "@/components/ui/photo-slot";
import { homepageImages } from "@/data/homepage-images";

const smallSteps = [
  { title: "Request prayer", description: "We're here for you.", href: "/prayer", className: "bg-sand hover:bg-[#c3daf0]" },
  { title: "Give", description: "Sow into the ministry.", href: "/give", className: "bg-butter hover:bg-[#ffd87d]" },
];

export function NextStepMosaic() {
  return (
    <section className="open-section" aria-labelledby="next-step-heading">
      <h2 id="next-step-heading" className="display-heading">
        Take your next step.
      </h2>
      <div className="mt-[clamp(1.75rem,3.4vw,3.25rem)] grid gap-[clamp(0.625rem,1.6vw,1.5rem)] lg:grid-cols-[1.6fr_1fr]">
        <Link
          href="/ministries"
          className="group relative flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-[1.75rem] bg-midnight text-white"
        >
          <PhotoSlot
            {...homepageImages.ministries}
            className="absolute inset-0 h-full w-full"
            sizes="(min-width: 1024px) 60vw, 100vw"
          />
          <span className="absolute inset-0 bg-gradient-to-b from-transparent from-40% to-midnight" aria-hidden="true" />
          <span className="relative p-7 md:p-9">
            <span className="block font-display text-[clamp(2rem,3.2vw,2.875rem)] font-bold leading-none tracking-[-0.02em] group-hover:underline">
              Find a ministry
            </span>
            <span className="mt-3 block text-lg font-medium">Discover where you can grow, serve and connect.</span>
          </span>
        </Link>

        <div className="grid gap-[clamp(0.625rem,1.6vw,1.5rem)]">
          {smallSteps.map((step) => (
            <Link
              key={step.href}
              href={step.href}
              className={`flex min-h-44 flex-col justify-end rounded-[1.75rem] p-7 transition-colors md:p-8 ${step.className}`}
            >
              <span className="font-display text-[2rem] font-bold leading-tight tracking-[-0.02em]">{step.title}</span>
              <span className="mt-1 text-lg">{step.description}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
