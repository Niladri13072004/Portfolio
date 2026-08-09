import {
  FiExternalLink,
  FiFileText,
  FiGithub,
  FiLinkedin,
  FiMail,
} from "react-icons/fi";
import { SiLeetcode } from "react-icons/si";

import "./Connect.scss";

const connectionLinks = [
  {
    number: "01",
    title: "Resume",
    description: "My complete journey →",
    action: "View resume",
    href: "https://drive.google.com/file/d/1qBmKmrXn0y6hhH1JGx1HBmLlwjxqb6y2",
    icon: FiFileText,
  },
  {
    number: "02",
    title: "GitHub",
    description: "The code behind my projects →",
    action: "Visit GitHub",
    href: "https://github.com/Niladri13072004",
    icon: FiGithub,
  },
  {
    number: "03",
    title: "LinkedIn",
    description: "My professional journey →",
    action: "Connect",
    href: "https://www.linkedin.com/in/niladri-singha-39a0a8326",
    icon: FiLinkedin,
  },
  {
    number: "04",
    title: "Email",
    description: "Have an idea or opportunity? →",
    action: "Say hello",
    href: "mailto:singhaniladri2004@gmail.com",
    icon: FiMail,
    email: true,
  },
];

const leetcodeStats = [
  ["1956", "Rating"],
  ["Knight", "Badge"],
  ["365", "Day streak"],
  ["500+", "Problems solved"],
];

const Connect = () => (
  <main className="connect-container">
    <header className="connect-terminal-header">
      <div className="connect-system-row">
        <span>Niladri.OS</span>
        <span className="connect-status">
          <span className="connect-status-dot" aria-hidden="true" />
          Online
        </span>
      </div>
      <div className="connect-header-copy">
        <p>External connections</p>
        <h2>Explore beyond this portfolio →</h2>
      </div>
    </header>

    <section className="connection-grid" aria-label="External profiles">
      {connectionLinks.map((connection) => {
        const Icon = connection.icon;

        return (
          <a
            className="connection-card"
            href={connection.href}
            target={connection.email ? undefined : "_blank"}
            rel={connection.email ? undefined : "noreferrer"}
            key={connection.title}
          >
            <div className="connection-card-heading">
              <Icon aria-hidden="true" />
              <span>
                {connection.number} / {connection.title}
              </span>
            </div>
            <p>{connection.description}</p>
            <span className="connection-action">
              {connection.action}
              <FiExternalLink aria-hidden="true" />
            </span>
          </a>
        );
      })}
    </section>

    <section className="leetcode-panel" aria-labelledby="leetcode-title">
      <div className="leetcode-heading">
        <div>
          <SiLeetcode aria-hidden="true" />
          <h2 id="leetcode-title">05 / LeetCode</h2>
        </div>
        <span className="connect-status">
          <span className="connect-status-dot" aria-hidden="true" />
          Active
        </span>
      </div>

      <div className="leetcode-stats">
        {leetcodeStats.map(([value, label], index) => (
          <div
            className={`leetcode-stat${
              index === leetcodeStats.length - 1 ? " leetcode-stat--wide" : ""
            }`}
            key={label}
          >
            <strong>{value}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>

      <a
        className="leetcode-link"
        href="https://leetcode.com/u/NiladriSingha_2004/"
        target="_blank"
        rel="noreferrer"
      >
        View profile
        <FiExternalLink aria-hidden="true" />
      </a>
    </section>
  </main>
);

export default Connect;
