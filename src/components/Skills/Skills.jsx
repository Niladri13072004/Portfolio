import {
  SiC,
  SiCplusplus,
  SiCrewai,
  SiCss,
  SiExpress,
  SiFastapi,
  SiGit,
  SiGithub,
  SiGreensock,
  SiHtml5,
  SiHuggingface,
  SiJavascript,
  SiKeras,
  SiLangchain,
  SiLanggraph,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiNumpy,
  SiOpencv,
  SiPandas,
  SiPython,
  SiPytorch,
  SiReact,
  SiScikitlearn,
  SiTailwindcss,
  SiTensorflow,
} from "react-icons/si";
import {
  TbAdjustmentsCog,
  TbApi,
  TbBinaryTree,
  TbBoxMultiple,
  TbChartDots,
  TbChartLine,
  TbDatabase,
  TbDatabaseSearch,
  TbDeviceDesktopCog,
  TbPlugConnected,
  TbRoute,
} from "react-icons/tb";

import "./Skills.scss";

const skillGroups = [
  {
    id: "languages",
    title: "Programming Languages",
    skills: [
      { name: "C", icon: SiC, color: "#A8B9CC" },
      { name: "C++", icon: SiCplusplus, color: "#659AD2" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "Python", icon: SiPython, color: "#FFD43B" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    skills: [
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: SiCss, color: "#663399" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
      { name: "React.js", icon: SiReact, color: "#61DAFB" },
      { name: "GSAP", icon: SiGreensock, color: "#88CE02" },
    ],
  },
  {
    id: "backend",
    title: "Backend & Databases",
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express.js", icon: SiExpress, color: "#FFFFFF" },
      { name: "FastAPI", icon: SiFastapi, color: "#009688" },
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "MySQL", icon: SiMysql, color: "#4E9BC6" },
      { name: "REST APIs", icon: TbApi, color: "#FFD166" },
    ],
  },
  {
    id: "ai-ml",
    title: "AI / ML",
    skills: [
      { name: "NumPy", icon: SiNumpy, color: "#4D77CF" },
      { name: "Pandas", icon: SiPandas, color: "#E70488" },
      { name: "Matplotlib", icon: TbChartLine, color: "#65BAEA" },
      { name: "OpenCV", icon: SiOpencv, color: "#5C3EE8" },
      { name: "Seaborn", icon: TbChartDots, color: "#4C72B0" },
      { name: "PyTorch", icon: SiPytorch, color: "#EE4C2C" },
      { name: "RAG", icon: TbDatabaseSearch, color: "#FFD166" },
      { name: "LangChain", icon: SiLangchain, color: "#62D6A4" },
      { name: "LangGraph", icon: SiLanggraph, color: "#9B87F5" },
      { name: "CrewAI", icon: SiCrewai, color: "#FF6B4A" },
      { name: "MCP", icon: TbPlugConnected, color: "#7FDBFF" },
      {
        name: "LLM Fine-Tuning (LoRA / QLoRA)",
        icon: TbAdjustmentsCog,
        color: "#F4D35E",
      },
      { name: "Hugging Face", icon: SiHuggingface, color: "#FFD21E" },
      { name: "Scikit-Learn", icon: SiScikitlearn, color: "#F7931E" },
      { name: "TensorFlow", icon: SiTensorflow, color: "#FF6F00" },
      { name: "Keras", icon: SiKeras, color: "#FF4D4D" },
    ],
  },
  {
    id: "core-tools",
    title: "Core Concepts & Tools",
    skills: [
      { name: "Data Structures", icon: TbBinaryTree, color: "#61DAFB" },
      { name: "Algorithms", icon: TbRoute, color: "#FFD166" },
      { name: "OOP", icon: TbBoxMultiple, color: "#A78BFA" },
      { name: "DBMS", icon: TbDatabase, color: "#47A248" },
      {
        name: "Operating Systems",
        icon: TbDeviceDesktopCog,
        color: "#A8B9CC",
      },
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
    ],
  },
];

const Skills = () => (
  <div className="skills-container">
    {skillGroups.map((group) => (
      <section
        className="skills-group"
        aria-labelledby={`skills-${group.id}`}
        key={group.id}
      >
        <h2 className="skills-group-header" id={`skills-${group.id}`}>
          {group.title}
        </h2>

        <ul className="skills-grid">
          {group.skills.map((skill) => {
            const Icon = skill.icon;

            return (
              <li
                className="skill-card"
                style={{ "--skill-accent": skill.color }}
                key={skill.name}
              >
                <span className="skill-icon" aria-hidden="true">
                  <Icon focusable="false" />
                </span>
                <span>{skill.name}</span>
              </li>
            );
          })}
        </ul>
      </section>
    ))}
  </div>
);

export default Skills;
