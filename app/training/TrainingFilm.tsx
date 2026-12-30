import MediaFilm, { type Film } from "@/components/MediaFilm";

type Scene = "hero" | "lesson" | "room";
const films: Partial<Record<Scene, Film>> = {
  room: {
    src: "/media/training/crt-classroom-walkthrough.mp4",
    poster: "/media/training/crt-classroom-walkthrough-poster.webp",
    label: "A walkthrough of the CRT classroom",
  },
};

export default function TrainingFilm({ scene }: { scene: Scene }) {
  const film = films[scene];
  return film ? <MediaFilm film={film} /> : null;
}
