/**
 * HOMEPAGE IMAGE CONFIGURATION
 * -----------------------------
 * Every homepage image reference lives here. Hope Fellowship currently
 * has the church building, the sanctuary, and photos from the December 2026
 * Christmas concert supplied by the church. Everywhere else a real photo is
 * genuinely needed, `recommended` documents exactly what to shoot or
 * source so a real image can drop in later — just replace the `src`
 * (or set `photo` from null to a path) and nothing else needs to change.
 */

export interface HomepagePhoto {
  src: string;
  alt: string;
  /** Where on the image the important content sits — keeps faces/subjects
   *  from being cropped awkwardly at different aspect ratios. */
  focalPosition: string;
}

export interface RecommendedPhoto {
  photo: HomepagePhoto | null;
  /** What to shoot or source when a real photo is ready to replace this slot. */
  recommended: string;
}

const sanctuaryPhoto: HomepagePhoto = {
  src: "/images/congregation.jpg",
  alt: "The Hope Fellowship Church sanctuary set up for worship",
  focalPosition: "center 35%",
};

const exteriorPhoto: HomepagePhoto = {
  src: "/images/church-building.jpg",
  alt: "The Hope Fellowship Church building on Molynes Road, with a red cross on its stone tower",
  // Keeps the cross in view when phones crop the sides.
  focalPosition: "47% 20%",
};

export const homepageImages = {
  hero: {
    photo: exteriorPhoto,
    recommended:
      "A wide, energetic shot of the congregation mid-worship — hands raised, room full, warm natural light.",
  } satisfies RecommendedPhoto,

  welcomeLarge: {
    photo: {
      src: "/images/worship-singing.jpg",
      alt: "Two women in yellow and pink singing together during worship",
      focalPosition: "50% 25%",
    },
    recommended:
      "A warm shot of the welcome team greeting visitors at the door, or the pastor engaging with the congregation.",
  } satisfies RecommendedPhoto,

  welcomeCandidOne: {
    photo: {
      src: "/images/congregation-clapping.jpg",
      alt: "Members of the congregation clapping during a service",
      focalPosition: "50% 30%",
    },
    recommended: "A candid close-up of fellowship after service — conversation, laughter, connection.",
  } satisfies RecommendedPhoto,

  welcomeCandidTwo: {
    photo: {
      src: "/images/worshipper-red.jpg",
      alt: "A woman in a red dress singing among the congregation",
      focalPosition: "45% 45%",
    },
    recommended: "Children's ministry or youth group in action.",
  } satisfies RecommendedPhoto,

  ministries: {
    photo: {
      src: "/images/choir-raised-words.jpg",
      alt: "The choir on stage, arms raised, holding signs that read promise, joy, love, strength and goodness",
      focalPosition: "50% 40%",
    },
    recommended: "The choir or another ministry in action.",
  } satisfies RecommendedPhoto,

  transformation: {
    photo: null,
    recommended:
      "A photo from a recent community outreach, food drive, or service project reflecting Hope Fellowship's social impact.",
  } satisfies RecommendedPhoto,

  churchLifeOne: {
    photo: null,
    recommended: "A candid photo from a recent Sunday service.",
  } satisfies RecommendedPhoto,

  churchLifeTwo: {
    photo: null,
    recommended: "A photo from a recent church event, small group, or community gathering.",
  } satisfies RecommendedPhoto,

  finalInvitation: {
    photo: sanctuaryPhoto,
    recommended: "A warm, wide shot of the sanctuary or congregation to close the page on an inviting note.",
  } satisfies RecommendedPhoto,
};
