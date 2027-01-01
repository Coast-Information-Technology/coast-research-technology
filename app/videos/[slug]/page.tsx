import {socialPreview} from "@/lib/share-image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { origin, videoObject, videos, watchPath } from "@/lib/videos";

type Props = { params: { slug: string } };
export const dynamicParams = false;

export function generateStaticParams() {
  return videos.map(({slug}) => ({slug}));
}

export function generateMetadata({params}: Props): Metadata {
  const v = videos.find(item => item.slug === params.slug);
  if (!v) notFound();
  const url = origin + watchPath(v);
  const image = socialPreview(watchPath(v));
  return {
    title:v.name+" | CRT", description:v.description, alternates:{canonical:url},
    robots:{index:true,follow:true,googleBot:{"max-video-preview":-1,"max-image-preview":"large"}},
    openGraph:{
      type:"video.other", url, title:v.name, description:v.description,
      images:[image],
      videos:[{url:origin+v.src,type:"video/mp4",width:v.width,height:v.height}]
    },
    twitter:{card:"summary_large_image",title:v.name,description:v.description,images:[image]}
  };
}

export default function Watch({params}: Props) {
  const v = videos.find(item => item.slug === params.slug);
  if (!v) notFound();
  return <main id="main-content" className="bg-white px-5 pb-20 pt-28 text-slate-950 md:pt-32">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(videoObject(v)).replace(/</g,"\\u003c")}}/>
    <article className="mx-auto max-w-5xl">
      <p className="text-xs font-semibold uppercase tracking-widest text-purple-800">CRT Video · {v.seconds} seconds · No audio</p>
      <h1 id="film-title" className="mb-6 mt-3 text-3xl font-semibold tracking-tight md:text-4xl">{v.name}</h1>
      <video controls playsInline preload="metadata" poster={v.poster} src={v.src}
        width={v.width} height={v.height} aria-labelledby="film-title" aria-describedby="film-description"
        className="max-h-[62vh] w-full rounded-2xl bg-slate-950 object-contain" style={{aspectRatio:v.width+"/"+v.height}}>
        <a href={v.src}>Open the video</a>
      </video>
      <p id="film-description" className="mt-6 max-w-3xl text-lg leading-8 text-slate-700">{v.description}</p>
      <a href={v.related} className="mt-5 inline-block font-semibold text-purple-800 underline underline-offset-4">{v.link} <span aria-hidden="true">→</span></a>
    </article>
  </main>;
}