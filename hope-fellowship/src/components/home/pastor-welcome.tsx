import { PrimaryButton } from "@/components/ui/buttons";
import { PhotoSlot } from "@/components/ui/photo-slot";
import { siteConfig } from "@/config/site";
import { AudioButton } from "@/components/home/audio-button";
import { pastorWelcome } from "@/config/visitor";
import { cn } from "@/lib/utils";

/** Appears once the pastor's own words are added in config/visitor.ts. */
export function PastorWelcome() {
  const { message, photo, audio } = pastorWelcome;
  if (!message) return null;

  return (
    <section
      className={cn(
        "open-section grid items-center gap-[clamp(2rem,5vw,5rem)] !pb-0",
        photo && "lg:grid-cols-[1fr_1.5fr]"
      )}
      aria-labelledby="pastor-heading"
    >
      {photo && (
        <PhotoSlot
          photo={photo}
          recommended=""
          className="aspect-square rounded-[1.75rem]"
          sizes="(min-width: 1024px) 38vw, 100vw"
        />
      )}
      <div>
        <h2 id="pastor-heading" className="display-heading">
          A welcome from our pastor.
        </h2>
        <p className="mt-7 max-w-[32em] text-[clamp(1.375rem,2vw,1.75rem)] font-medium leading-snug">{message}</p>
        <p className="mt-7 text-xl font-bold">
          {siteConfig.pastorName}
          <span className="block text-lg font-normal">Senior Pastor</span>
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          {audio && <AudioButton src={audio} label="Hear his welcome" />}
          <PrimaryButton href="/watch" className="bg-primary px-7 py-4 text-white hover:bg-primary-dark">
            Watch our latest message
          </PrimaryButton>
        </div>
      </div>
    </section>
  );
}
