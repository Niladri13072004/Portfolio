import { FiArrowUpRight } from "react-icons/fi";

import "./WhatsNext.scss";

const currentFocus = [
  "AI Engineering",
  "Full-Stack Development",
  "System Design",
  "Competitive Programming",
];

const WhatsNext = () => (
  <main className="whats-next-container">
    <header className="whats-next-hero">
      <p className="whats-next-kicker">What&apos;s next?</p>
      <h2>I&apos;m just getting started.</h2>
    </header>

    <section className="whats-next-story">
      <p>
        From Mechanical Engineering to <strong>software development,
        competitive programming, full-stack development, and AI</strong>, my
        journey has been about exploring, building, and constantly learning.
      </p>
      <p>
        I&apos;m still figuring out how far I can take it — <strong>one problem,
        one project, and one idea at a time.</strong>
      </p>
    </section>

    <section className="whats-next-focus" aria-labelledby="focus-title">
      <h3 id="focus-title">Currently exploring</h3>
      <ul>
        {currentFocus.map((focus) => (
          <li key={focus}>{focus}</li>
        ))}
      </ul>
    </section>

    <section className="whats-next-cta">
      <p>Have something interesting in mind?</p>
      <a
        href="https://mail.google.com/mail/?view=cm&fs=1&to=singhaniladri2004%40gmail.com"
        target="_blank"
        rel="noreferrer"
      >
        Let&apos;s build something.
        <FiArrowUpRight aria-hidden="true" />
      </a>
      <small>
        Projects, collaborations, hackathons, ideas, or simply a good technical
        conversation.
      </small>
    </section>

    <footer className="whats-next-footer">
      <div>
        <strong>Niladri Singha</strong>
        <span>Mechanical Engineering • Software • AI</span>
      </div>
      <p>© 2026 Niladri Singha</p>
    </footer>
  </main>
);

export default WhatsNext;
