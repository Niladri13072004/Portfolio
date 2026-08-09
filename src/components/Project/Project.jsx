import "./Project.scss";
import { assetUrl } from "../../utils/assets";

const portfolioProjects = [
  {
    title: "Seatline Kolkata",
    description: [
      "A web application that helps users choose better cinema seats. Visitors select a movie hall, date, showtime, and available seat; the app then rates the viewing experience as Excellent, Great, Good, or Compromised from the hall layout and viewing angle.",
      "A review summary explains why the seat is or is not recommended, helping users make a more informed choice before booking.",
    ],
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript 5.9",
      "Three.js 0.185",
      "WebGL",
      "InstancedMesh",
      "Tailwind CSS 4",
    ],
    imageUrl: assetUrl("/images/projects/seatline-kolkata.png"),
    liveUrl: "https://seatline.cityofjoy.workers.dev",
  },
  {
    title: "Spirit Rush",
    description: [
      "A competitive F1-style racing experience with multiple race maps, 10 AI opponents, and 10 game modes. Players can choose quick races, championships, or competitive races against other players, with varied tracks and opponents making every race feel different.",
    ],
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript 5.9",
      "Three.js 0.185",
      "WebGL",
      "InstancedMesh",
      "Tailwind CSS 4",
    ],
    imageUrl: assetUrl("/images/projects/spirit-rush.png"),
    liveUrl: "https://apexformularacing.com/",
  },
  {
    title: "Skating Game",
    description: [
      "A 3D skating experience built in The Sandbox with four distinct modes: Score Attack, Colour Mode, Free Skate, and Leaderboard. Players can explore the environment, chase high scores, and compete for the top spot across different gameplay mechanics.",
    ],
    technologies: ["The Sandbox Game Maker", "Game Maker Logic", "WebGL", "GLB"],
    imageUrl: assetUrl("/images/projects/skating-game.png"),
    liveUrl:
      "https://studio.sandbox.game/play/0ab9fde7-b8e3-419a-8bf7-7b9c971d6232",
  },
  {
    title: "Aura Creative Agency",
    description: [
      "A modern digital agency website showcasing AI-focused product design, UX/UI, branding, and digital experiences. It presents services, client work, design philosophy, case studies, and an end-to-end process spanning strategy, research, prototyping, visual design, and production delivery.",
    ],
    technologies: ["HTML", "CSS", "JavaScript"],
    imageUrl: assetUrl("/images/projects/aura-creative-agency.png"),
    liveUrl: "https://niladri13072004.github.io/Aura-Creative-Agency/",
  },
  {
    title: "The Kalpa Studio",
    description: [
      "A digital design and technology studio website for presenting websites, apps, branding, and AI-powered solutions. It highlights services, recent and awarded work, and a product approach centered on smart interactions, polished UX, and strong visual design.",
    ],
    technologies: ["HTML", "CSS", "JavaScript"],
    imageUrl: assetUrl("/images/projects/kalpa-studio.png"),
    liveUrl: "https://niladri13072004.github.io/The-Kalpa-Studio/",
  },
  {
    title: "Ananda Golf Club",
    description: [
      "A modern golf club website showcasing Ananda Golf Club's facilities, experiences, and services. Immersive visuals and interactive sections introduce the Toptracer range, lessons, adventure golf, cafe, events, and booking options before visitors arrive.",
    ],
    technologies: ["HTML", "CSS", "JavaScript"],
    imageUrl: assetUrl("/images/projects/ananda-golf-club.png"),
    liveUrl: "https://niladri13072004.github.io/Ananda-Golf-Club/",
  },
  {
    title: "Typing Shooter Game",
    description: [
      "A fast-paced typing shooter where accuracy and speed directly control gameplay. Players type words carried by incoming enemies before they reach the player, while dynamic spawning, character matching, score progression, and continuous updates create an arcade-style typing challenge.",
    ],
    technologies: ["HTML", "CSS", "JavaScript"],
    imageUrl: assetUrl("/images/projects/typing-shooter.png"),
    liveUrl: "https://niladri13072004.github.io/Typing-shooter-game/",
  },
  {
    title: "URL Shortener",
    description: [
      "A full-stack platform for creating, managing, and tracking shortened links. Users can create custom aliases, manage links through an authenticated experience, and monitor click analytics.",
      "The backend uses structured REST APIs, authentication, redirect tracking, caching considerations, and scalable data-management patterns.",
    ],
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "JWT"],
    imageUrl: assetUrl("/images/projects/url-shortener.png"),
    liveUrl: "https://url-shortener-rho-rust.vercel.app/",
  },
  {
    title: "RAG Application",
    description: [
      "A production-oriented conversational AI assistant for uploading PDF and DOCX files and exploring them through natural-language conversations. Hybrid retrieval, query understanding, reranking, memory, and multi-stage verification improve answer relevance and reliability.",
      "Its pipeline combines BGE vector search, BM25, RRF fusion, cross-encoder reranking, query rewriting, intent classification, dynamic retrieval, LLM-as-a-Judge evaluation, answer verification, and self-correction.",
    ],
    technologies: [
      "Python",
      "LangChain",
      "ChromaDB",
      "BGE",
      "BM25",
      "Cross-Encoder",
      "Gradio",
      "LLMs",
    ],
    imageUrl: assetUrl("/images/projects/rag-application.png"),
    liveUrl: "https://adv-rag-production-c7f4.up.railway.app/",
  },
  {
    title: "LocalPulse",
    description: [
      "A hyper-local civic engagement platform connecting citizens with municipal ward administration. Citizens can report infrastructure problems with photos and GPS, track complaints, discuss and upvote issues, and discover local events and services.",
      "AI-powered triage, ward analytics, maps, gamification, notifications, offline-first behavior, and an admin dashboard support issue routing and resolution tracking.",
    ],
    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "Python",
      "SQLite",
      "Zustand",
      "Gemini AI",
      "Expo Router",
      "NativeWind",
    ],
    imageUrl: assetUrl("/images/projects/localpulse.png"),
    liveUrl:
      "https://expo.dev/accounts/niladri_singha_2004/projects/localpulse/builds/f7452338-e98e-4d43-bdd2-5dc17b3d349b",
    portrait: true,
  },
];

const ProjectsShowcase = () => (
  <main className="projects-container">
    {portfolioProjects.map((project, index) => (
      <article className="portfolio-project" key={project.title}>
        <div className="portfolio-project-copy">
          <p className="portfolio-project-number">
            Project {String(index + 1).padStart(2, "0")} / 10
          </p>
          <h2 className="portfolio-project-title">{project.title}</h2>
          <div className="portfolio-project-description">
            {project.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <ul className="portfolio-project-technologies" aria-label="Technologies">
            {project.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        </div>

        <a
          className="project-preview-link"
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open ${project.title} live website in a new tab`}
        >
          <img
            className={`project-preview-image${
              project.portrait ? " project-preview-image--portrait" : ""
            }`}
            src={project.imageUrl}
            alt={`${project.title} project preview`}
            loading="lazy"
            decoding="async"
          />
          <span className="project-preview-action">Open live site</span>
        </a>
      </article>
    ))}
  </main>
);

const Project = () => <ProjectsShowcase />;

export default Project;
