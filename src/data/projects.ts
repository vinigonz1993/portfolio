import vpslensImage from "../assets/vpslens.png";
import tracevaultImage from "../assets/tracevault.png";
import mindtestImage from "../assets/mindtest.png";
import seahorseImage from "../assets/seahorse.png";
import mochaImage from "../assets/mocha.png";

export interface Project {
  name: string;
  description: string;
  technologies: string[];
  image: string;
  url: string | null;
}

export const projects: Project[] = [
  {
    name: "Seahorse",
    description:
      "Seahorse is a clinical research platform that centralizes healthcare workflows, patient data collection, and study operations, with customizable intake forms, structured clinical data, and document processing.",
    technologies: [
      "Python",
      "Django",
      "Django REST Framework",
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "AWS",
      "Docker",
      "Kubernetes",
      "API Integration",
      "Terraform",
    ],
    image: seahorseImage,
    url: null
  },
  {
    name: "MindTest",
    description:
      "MindTest is a decision-assessment platform that reveals how people make decisions under ambiguity, pressure, and real-world constraints, turning behavioral evidence into structured, auditable, longitudinal data.",
    technologies: [
      "Python",
      "Django",
      "Django REST Framework",
      "React",
      "TypeScript",
      "PostgreSQL",
      "AWS",
      "Docker",
      "OpenAI API",
      "API Integration",
      "Terraform"
    ],
    image: mindtestImage,
    url: "https://pro.mindtest.com.br"
  },
  {
    name: "Tracevault",
    description:
      "Tracevault is a secure, decentralized platform for managing and auditing digital assets, providing transparent ownership tracking, structured data management, and API-driven access through a modern web interface.",
    technologies: [
      "TypeScript",
      "Node.js",
      "Express",
      "Docker",
      "PostgreSQL",
      "React",
      "SSR",
    ],
    image: tracevaultImage,
    url: null
  },
  {
    name: "Mocha PDF",
    description:
      "Mocha PDF is a lightweight tool for compressing PDF files, optimizing file size while maintaining document quality. It provides a simple web interface for uploading, processing, and downloading compressed PDFs efficiently.",
    technologies: [
      "TypeScript",
      "Node.js",
      "React",
    ],
    image: mochaImage,
    url: "https://mocha.vgonzalez.dev"
  },
  {
    name: "VPSLens",
    description:
      "VPSLens is a desktop dashboard for securely monitoring and managing Linux VPS infrastructure over SSH, with visibility into servers, Docker containers, and runtime information.",
    technologies: [
      "TypeScript",
      "Node.js",
      "React",
      "Docker",
      "SSH",
      "Electron",
    ],
    image: vpslensImage,
    url: null
  },
];