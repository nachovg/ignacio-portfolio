import {
  SiReact,
  SiAngular,
  SiApachecordova,
  SiJquery,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiNodedotjs,
  SiTailwindcss,
  SiWordpress,
  SiSass,
  SiNativescript, 
  SiRedux,
  SiKnexdotjs
} from "react-icons/si";

import { FaAws, FaJava } from "react-icons/fa";


export const jobExperience = [
  {
    title: "Full-stack engineer",
    company: "IFZ S.A",
    period: "2018-2025",
    description: "Built and maintained enterprise web and mobile banking interfaces used by thousands of users across the region. Worked on scalable front-end features, API integrations, performance improvements, and cloud-connected applications in a high-demand financial services environment.",
    direction: "right", 
    technologies: [
      {name:"React", icon: SiReact}, 
      {name:"Angular", icon: SiAngular}, 
      {name:"Typescript", icon: SiTypescript}, 
      {name:"JavaScript", icon: SiJavascript}, 
      {name:"Cordova", icon: SiApachecordova}, 
      {name:"HTML", icon: SiHtml5}, 
      {name:"Css", icon: SiCss}, 
      {name:"JQuery", icon: SiJquery}, 
      {name:"Java", icon: FaJava}, 
      {name:"AWS", icon: FaAws}

]},
  {
    title: "Full-stack engineer",
    company: "CODA",
    period: "2025-Present",
    description: "Architecting and developing a veterinary management platform with a responsive front end, custom API integration, authentication flows, and AWS-based deployment. Focused on component-based UI, TypeScript, Tailwind CSS, and scalable front-end/back-end integration.",
    direction: "left", 
    technologies: [
      {name:"React", icon: SiReact}, 
      {name:"Tailwind", icon: SiTailwindcss}, 
      {name:"TypeScript", icon: SiTypescript}, 
      {name:"Next.js", icon: SiKnexdotjs}]      
  },
  {
    title: "Freelance developer",
    company: "Tuuls",
    period: "2019-2022",
    description: "Built web applications for small business clients using React, Node.js, TypeScript, and REST APIs. Developed reusable components, responsive interfaces, routing flows, backend integrations, and maintainable styling patterns with CSS/SCSS.",
    direction: "left", 
    technologies: [
      {name:"React", icon: SiReact}, 
      {name:"Node.js", icon: SiNodedotjs}, 
      {name:"Wordpress", icon: SiWordpress}, 
      {name:"SASS", icon: SiSass},]
    },
  {
    title: "Front-end engineer",
    company: "Leaf",
    period: "2017-2018",
    description: "Developed front-end and mobile features using React, React Native, Redux, JavaScript, HTML, and CSS/SCSS. Built responsive interfaces, reusable components, and maintainable styles while collaborating within Agile/Scrum teams.",
    direction: "right", 
    technologies: [
      {name: "React", icon: SiReact}, 
      {name: "React Native", icon: SiReact}, 
      {name: "Redux", icon: SiRedux}, 
      {name: "SASS", icon: SiSass}]

      
  }
];