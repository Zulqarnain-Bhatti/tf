import { createFileRoute } from "@tanstack/react-router";
import { Portfolio } from "@/components/portfolio/Portfolio";

const title = "Muhammad Zulqarnain Bhatti | Red Teaming, VAPT & Offensive Security";
const description =
  "Portfolio of Muhammad Zulqarnain Bhatti, a cybersecurity professional specializing in Red Teaming, VAPT, penetration testing and web application security.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Muhammad Zulqarnain Bhatti",
          alternateName: "Zulqarnain Bhatti",
          url: "https://zulqarnainbhatti.vercel.app",
          jobTitle: "Cybersecurity Professional | Red Teaming | VAPT | Offensive Security",
          email: "mailto:m.zulqarnain.bhati@gmail.com",
          alumniOf: { "@type": "CollegeOrUniversity", name: "Air University" },
          worksFor: { "@type": "Organization", name: "Z3X Cybersecurity Academy" },
          sameAs: [
            "https://www.linkedin.com/in/muhammadzulqarnainbhatti/",
            "https://github.com/Zulqarnain-Bhatti",
            "https://www.instagram.com/apex._.zain/",
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return <Portfolio />;
}
