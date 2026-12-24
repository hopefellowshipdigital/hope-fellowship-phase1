import { PrimaryButton, TextButton } from "@/components/ui/buttons";
import { siteConfig } from "@/config/site";
import { visitorConfig } from "@/config/visitor";

const telephone = `tel:+1${siteConfig.phone.replace(/\D/g, "")}`;

/** Joins confirmed details and drops any still empty in visitorConfig. */
const sentences = (...parts: string[]) => parts.filter(Boolean).join(" ");

const steps = [
  {
    title: "You arrive",
    body: sentences(
      `Come to ${siteConfig.address} before ${visitorConfig.serviceTime}.`,
      visitorConfig.dressGuidance,
      visitorConfig.parkingInformation,
      visitorConfig.arrivalGuidance
    ),
  },
  {
    title: "We worship together",
    body: sentences("Worship, prayer and a message from the Word.", visitorConfig.serviceLength),
  },
  {
    title: "Your children are welcome",
    body:
      visitorConfig.childrenInformation ||
      "Bringing little ones? Call us before you come and we'll help you plan the morning.",
  },
];

export function FirstSunday() {
  return (
    <div className="panel-gutter">
      <section
        id="first-sunday"
        aria-labelledby="first-sunday-heading"
        className="panel grid scroll-mt-28 gap-[clamp(1.25rem,5vw,5rem)] bg-sand lg:grid-cols-[1fr_1.35fr]"
      >
        <div>
          <h2 id="first-sunday-heading" className="display-heading">
            Your first Sunday.
          </h2>
          <p className="mt-6 max-w-[26em] text-lg md:text-xl">
            Not sure what to expect? Here is how the morning goes.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
            <PrimaryButton href={telephone} className="bg-midnight px-7 py-4 text-white hover:bg-primary">
              Call with a question
            </PrimaryButton>
            <TextButton href="/plan-your-visit" className="py-2 text-lg text-midnight">
              See the full guide
            </TextButton>
          </div>
        </div>

        <ol className="divide-y divide-midnight/25">
          {steps.map((step, index) => (
            <li key={step.title} className="flex gap-[clamp(1.125rem,2.2vw,2rem)] py-7 first:lg:pt-0 last:pb-0">
              <span
                aria-hidden="true"
                className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-accent font-display text-[1.75rem] font-extrabold leading-none"
              >
                {index + 1}
              </span>
              <div>
                <h3 className="text-[clamp(1.625rem,2.2vw,2rem)] font-bold leading-tight">{step.title}</h3>
                <p className="mt-2 text-lg">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
