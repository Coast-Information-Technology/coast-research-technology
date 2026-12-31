// Add approved films here to generate their watch pages, structured data and sitemap entries.
export const origin = "https://coastresearchtechnology.com";
export type FilmEntry = {
  slug:string; name:string; description:string; src:string; poster:string;
  width:number; height:number; seconds:number; published:string; related:string; link:string;
};

// Verified public migration deployment containing all five films.
const launch = "2026-12-31T03:12:42Z";
export const videos: readonly FilmEntry[] = [
  {
    slug:"crt-classroom", name:"Inside CRT’s classroom in Ibadan",
    description:"The camera moves past desks and laptops in CRT’s Ibadan classroom, showing the seating layout and the display at the front of the room.",
    src:"/media/training/crt-classroom-walkthrough.mp4", poster:"/media/training/crt-classroom-walkthrough-poster.webp",
    width:848, height:384, seconds:7, published:launch,
    related:"/training", link:"Explore training in Ibadan"
  },
  {
    slug:"asancha", name:"Asancha’s UK property search homepage",
    description:"See how Asancha introduces off-market and below-market-value property deals in the UK. Property footage plays behind the link to available listings.",
    src:"/media/projects/asancha-hero-two-passes.mp4", poster:"/media/projects/asancha-hero-two-passes-poster.webp",
    width:1280, height:588, seconds:16, published:launch,
    related:"/projects/asancha", link:"Explore the Asancha project"
  },
  {
    slug:"techedu-solution", name:"Education and career opportunities on TechEdu Solution",
    description:"Watch the TechEdu Solution homepage cycle through examples of academic and career support, including scholarships and ways to connect with opportunities.",
    src:"/media/projects/techedu-hero-01-05.mp4", poster:"/media/projects/techedu-hero-01-05-poster.webp",
    width:1280, height:594, seconds:23, published:launch,
    related:"/projects/techedu-solution", link:"Explore the TechEdu Solution project"
  },
  {
    slug:"noornest-cleaning", name:"Noornest Cleaning’s service and booking homepage",
    description:"See how Noornest presents cleaning services in London, Greater Manchester and Berkshire, with options to book a clean or request a free quote.",
    src:"/media/projects/noornest-hero-loop.mp4", poster:"/media/projects/noornest-hero-loop-poster.webp",
    width:1280, height:582, seconds:6, published:launch,
    related:"/projects/noornest-cleaning", link:"Explore the Noornest Cleaning project"
  },
  {
    slug:"padeespace", name:"PadeeSpace’s student community homepage",
    description:"Watch the headline change on PadeeSpace’s homepage as it introduces ways for students to earn and collaborate. This student project combines brand design and frontend development.",
    src:"/media/projects/padeespace.mp4", poster:"/media/projects/padeespace.webp",
    width:1440, height:860, seconds:13, published:launch,
    related:"/projects/padeespace", link:"Explore the PadeeSpace student project"
  }
];

export const watchPath = (v: FilmEntry) => "/videos/" + v.slug;
export function videoObject(v: FilmEntry) {
  const url = origin + watchPath(v);
  return {
    "@context":"https://schema.org", "@type":"VideoObject", "@id":url+"#video",
    name:v.name, description:v.description, url, mainEntityOfPage:url,
    thumbnailUrl:[origin+v.poster], contentUrl:origin+v.src,
    uploadDate:v.published, duration:"PT"+v.seconds+"S", encodingFormat:"video/mp4",
    publisher:{"@type":"Organization","@id":origin+"/#organization",name:"Coast Research Technology",url:origin+"/"}
  };
}
