import MediaFilm, { type Film } from "@/components/MediaFilm";

type Scene = "hero" | "lesson" | "room";
const films: Partial<Record<Scene, Film>> = {
  room: {
    ratio: "848 / 384",
    src: "/media/training/crt-classroom-walkthrough.mp4",
    poster: "/media/training/crt-classroom-walkthrough-poster.webp",
    label: "A walkthrough of the CRT classroom",
  },
};

export default function TrainingFilm({ scene }: { scene: Scene }) {
  // The room tour stands in for the hero film until teaching footage is available.
  const film = films[scene] ?? (scene === "hero" ? films.room : undefined);
  return film ? <figure className="mx-auto max-w-3xl">
    <MediaFilm film={film} />
    {film===films.room && <figcaption className="text-center text-sm font-medium">Inside our Ibadan classroom · 7-second tour</figcaption>}
  </figure> : null;
}
