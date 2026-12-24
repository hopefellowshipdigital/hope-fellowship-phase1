import type { HomepagePhoto } from "@/data/homepage-images";

/**
 * VISITOR CONFIGURATION
 * -----------------------
 * Visitor-specific settings not already covered by src/config/site.ts.
 * Fields left as an empty string are genuinely unconfirmed — components
 * reading this file must treat an empty value as "not yet available"
 * and fall back to visitor-friendly language ("contact the church team"),
 * never a bracket placeholder.
 */
export const visitorConfig = {
  serviceDay: "Sunday",
  serviceTime: "9:00 AM",
  registrationRequired: false,
  arrivalGuidance: "",
  parkingInformation: "Parking is available on the church grounds.",
  publicTransportInformation: "",
  childrenInformation: "",
  accessibilityInformation: "",
  /** About how long the service runs, as a full sentence. */
  serviceLength: "",
  dressGuidance: "Come as you are.",
};

/**
 * The homepage welcome from the pastor. The section stays hidden until
 * `message` holds his own words — never write a message on his behalf.
 */
export const pastorWelcome: {
  message: string;
  photo: HomepagePhoto | null;
  /** A recording of the same message, or "" for none. */
  audio: string;
} = {
  message:
    "You've found us! Welcome to our church, Hope Fellowship. We're happy to have you and we'd love to have you stay with us. Come feel at home, and experience the love of God and the warmth of our church family.",
  photo: {
    src: "/images/pastor-brodber.jpg",
    alt: "Rev. Christopher Brodber",
    focalPosition: "50% 30%",
  },
  audio: "/audio/pastor-welcome.mp3",
};
