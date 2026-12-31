const base = "https://coastresearchtechnology.com";

export default function CourseSchema({
  name,
  path,
  description,
  months,
}: {
  name: string;
  path: string;
  description: string;
  months: 3 | 7;
}) {
  const course = {
    "@context": "https://schema.org",
    "@type": "Course",
    name,
    description,
    url: base + path,
    provider: {
      "@type": "Organization",
      "@id": base + "/#organization",
      name: "Coast Research Technology",
      url: base + "/",
    },
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "onsite",
      duration: "P" + months + "M",
      location: {
        "@type": "Place",
        name: "Coast Research Technology",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Ibadan",
          addressRegion: "Oyo",
          addressCountry: "NG",
        },
      },
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(course).replace(/</g, "\\u003c"),
      }}
    />
  );
}
