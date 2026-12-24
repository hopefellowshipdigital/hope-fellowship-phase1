import { siteConfig } from "@/config/site";

export function SundayInfoPanel() {
  const schedule = siteConfig.serviceSchedule[0];
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.address)}`;

  return (
    <div className="panel-gutter mt-[clamp(0.625rem,1.6vw,1.5rem)]">
      <section
        aria-label="This Sunday"
        className="panel flex flex-col gap-3 bg-accent !py-7 text-midnight md:flex-row md:items-center md:justify-between md:gap-12 md:!py-9"
      >
        <p className="font-display text-[clamp(1.875rem,3.2vw,2.875rem)] font-bold leading-tight tracking-[-0.02em]">
          This {schedule.day}, {schedule.time}
        </p>
        <p className="text-lg font-medium">{siteConfig.address}</p>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="self-start py-2 text-lg font-bold underline underline-offset-4 hover:no-underline md:self-auto"
        >
          Get directions
        </a>
      </section>
    </div>
  );
}
