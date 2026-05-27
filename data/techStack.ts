import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiNodedotjs,
  SiExpress,
  SiDocker,
  SiGit,
  SiGithubactions,
  SiJira,
  SiFigma,
  SiTailwindcss
} from "react-icons/si";

import { FaAws, FaJava } from "react-icons/fa";

export const techStack = [
  {
    title: "Frontend",
    items: [
      { name: "React", icon: SiReact },
      { name: "TypeScript", icon: SiTypescript },
      { name: "JavaScript", icon: SiJavascript },
      { name: "HTML", icon: SiHtml5 },
      { name: "CSS", icon: SiCss },
      { name: "Tailwind", icon: SiTailwindcss }
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Java", icon: FaJava },
      { name: "REST APIs", icon: SiExpress },
    ],
  },
  {
    title: "Cloud & DevOps",
    items: [
      { name: "AWS", icon: FaAws },
      { name: "Docker", icon: SiDocker },
      { name: "Git", icon: SiGit },
      { name: "GitHub Actions", icon: SiGithubactions },
    ],
  },
  {
    title: "Tools & Process",
    items: [
      { name: "Jira", icon: SiJira },
      { name: "Agile/Scrum", icon: SiJira },
    ],
  },
];