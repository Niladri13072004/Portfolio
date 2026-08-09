import "./About.scss";
import { assetUrl } from "../../utils/assets";

const About = () => (
  <article className="about-container">
    <div className="about-layout">
      <figure className="about-portrait-card">
        <div className="about-portrait-frame">
          <img
            src={assetUrl("/images/about-niladri.png")}
            alt="Niladri Singha"
            className="about-portrait"
          />
        </div>
        <figcaption>Niladri Singha</figcaption>
      </figure>

      <div className="about-copy">
        <p className="about-lead">
          <strong>
            I&apos;m Niladri — a Mechanical Engineering student at IIEST
            Shibpur who found his passion in software.
          </strong>
        </p>

        <p>
          I started with competitive programming and DSA, solving 500+
          problems and earning the LeetCode Knight badge. That curiosity
          eventually took me into <strong>full-stack development, AI/ML, and AI
          engineering</strong>, where I now spend most of my time building and
          experimenting.
        </p>

        <p>
          I&apos;ve built <strong>web applications, games, AI-powered tools, and
          RAG systems</strong>, and I enjoy going beyond simply making something
          work — understanding <em>why</em> it works and how to make it better.
        </p>

        <p>
          Outside code, you&apos;ll probably find me around <strong>cricket,
          guitar, college activities, or exploring something new</strong>.
        </p>

        <p className="about-closing">
          <strong>
            Mechanical Engineering is what I&apos;m studying. Building with
            software is what I&apos;m passionate about.
          </strong>
        </p>
      </div>
    </div>
  </article>
);

export default About;
