import MediaFilm from "@/components/MediaFilm";
import { videos, watchPath } from "@/lib/videos";

type Scene = "hero" | "lesson" | "room";
export default function TrainingFilm({scene}: {scene: Scene}) {
  const v = videos.find(item => item.slug === "crt-classroom");
  if (!v || scene === "lesson") return null;
  return <figure className="mx-auto max-w-3xl">
    <MediaFilm film={{src:v.src,poster:v.poster,label:v.name,ratio:v.width+" / "+v.height}}/>
    <figcaption className="text-center text-sm font-medium">Inside our Ibadan classroom · {v.seconds}-second tour{" "}
      <a href={watchPath(v)} className="inline-block underline underline-offset-4">View video details</a>
    </figcaption>
  </figure>;
}