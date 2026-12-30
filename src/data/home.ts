import about from "../assets/images/home/about.png";
import call from "../assets/images/home/call.png";
import code from "../assets/images/home/code.png";
import personal from "../assets/images/home/personal.png";
import blog from "../assets/images/home/blog.png";
import travel from "../assets/images/home/travel.png";

export const HOME = {
  title: "Nico Kupfer, CTO at Barkbase, developer and traveler",
  description:
    "I'm Nico Kupfer, CTO at Barkbase near Zürich. Here you'll find the software I build, my hikes and races, and a few short stories.",
  intro: "I'm Nico Kupfer, CTO at Barkbase. I build AI systems and web apps, and I walk long distances when I can."
};

export const CARDS = [
  { name: "About", text: "learn about me", url: "/about", image: about, alt: "Nico Kupfer waving" },
  { name: "Contact", text: "contact me", url: "/contact", image: call, alt: "Nico Kupfer on the phone" },
  { name: "Portfolio", text: "code stuff", url: "/projects", image: code, alt: "Nico Kupfer typing on a laptop" },
  { name: "Projects", text: "non-code stuff", url: "/art", image: personal, alt: "Nico Kupfer reading a notebook, with a backpack on" },
  { name: "Blog", text: "short stories", url: "/blog", image: blog, alt: "Nico Kupfer reading a book with a cup of coffee" },
  { name: "Outdoors", text: "hikes and travels", url: "https://travel.kupfer.es/u/nico", image: travel, alt: "Nico Kupfer wrapped in a sleeping bag" }
];
