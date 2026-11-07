// Launch videos, one per project (made with the /brag skill; files live in public/videos).
// Adding a video: drop `<slug>.mp4`, `<slug>.jpg`, `<slug>.preview.mp4` (640px, silent) and
// `<slug>.poster-sm.jpg` into public/videos and add the slug here.

export type LaunchVideo = {
  /** Full video with sound, played on the case-study page. */
  src: string;
  poster: string;
  /** Small silent loop for project cards. */
  preview: string;
  posterSmall: string;
  /** Display length, e.g. "0:24". */
  duration: string;
  seconds: number;
  width: number;
  height: number;
  /** False when the soundtrack is not the credited ende.app track. */
  credited?: boolean;
};

const make = (slug: string, seconds: number): LaunchVideo => ({
  src: `/videos/${slug}.mp4`,
  poster: `/videos/${slug}.jpg`,
  preview: `/videos/${slug}.preview.mp4`,
  posterSmall: `/videos/${slug}.poster-sm.jpg`,
  seconds,
  duration: `0:${String(Math.round(seconds)).padStart(2, "0")}`,
  width: 1920,
  height: 1080,
});

export const videos: Readonly<Record<string, LaunchVideo | undefined>> = {
  prysm: make("prysm", 23.57),
  unbluff: { ...make("unbluff", 22.5), credited: false },
  driftcheck: make("driftcheck", 23.85),
};

export const getVideo = (slug: string): LaunchVideo | undefined => videos[slug];

/** The soundtrack is CC BY 4.0, so it is credited wherever a video plays. */
export const musicCredit = {
  text: "Music: “Happy Beats / Business Moves” by ende.app, CC BY 4.0",
  href: "https://ende.app/en",
} as const;
