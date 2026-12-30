export const SITE = {
  name: "Nico Kupfer",
  url: "https://nico.kupfer.es",
  jobTitle: "Chief Technology Officer",
  employer: { name: "Barkbase", url: "https://barkbase.app" }
};

/** Profiles that belong to Nico. Search engines use them to connect the pages. */
export const PROFILES = [
  "https://www.linkedin.com/in/nico-kupfer/",
  "https://github.com/nicojones",
  "https://www.youtube.com/@NicoKupfer"
];

export type Section = "projects" | "art" | "blog";

export const SECTIONS: Record<Section, { title: string; pageTitle: string; description: string }> = {
  projects: {
    title: "Portfolio",
    pageTitle: "Portfolio",
    description: "Software Nico Kupfer has built: AI tools, a travel blog, a desktop app, travel maps and canvas experiments."
  },
  art: {
    title: "Personal projects",
    pageTitle: "Personal projects",
    description: "What Nico Kupfer does away from the computer: a book about India, a film about the Kungsleden, and half marathons."
  },
  blog: {
    title: "Short stories",
    pageTitle: "Short stories",
    description: "Short stories and texts by Nico Kupfer, and a guide to packing a backpack."
  }
};
