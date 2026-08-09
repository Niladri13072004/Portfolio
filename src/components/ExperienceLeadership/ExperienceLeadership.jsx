import "./ExperienceLeadership.scss";
import { assetUrl } from "../../utils/assets";

const leadershipRoles = [
  {
    organization: "CodeIIEST",
    role: "Member",
    description:
      "Contribute to coding practice sessions and peer-learning activities, collaborating with fellow students to strengthen problem-solving and competitive programming skills.",
    image: assetUrl("/images/experience-leadership/codeiiest.png"),
    imageAlt: "CodeIIEST logo",
  },
  {
    organization: "GDG On Campus",
    role: "Competitive Programming Team",
    description:
      "Actively participate in coding contests, discussions, and problem-solving activities, learning alongside a community of developers and competitive programmers.",
    image: assetUrl("/images/experience-leadership/gdg-on-campus.png"),
    imageAlt: "Google Developer Group IIEST Shibpur logo",
  },
  {
    organization: "REBECA",
    role: "Organizing Committee",
    description:
      "Contribute to organizing and coordinating college activities, gaining hands-on experience in teamwork, communication, planning, and execution.",
    image: assetUrl("/images/experience-leadership/rebeca-2026.png"),
    imageAlt: "REBECA 2026 logo",
  },
];

const ExperienceLeadership = () => (
  <main className="experience-leadership-container">
    <p className="experience-leadership-intro">
      I believe growth doesn&apos;t happen only through individual work — being
      part of communities, collaborating with others, and taking responsibility
      are equally important.
    </p>

    <div className="experience-leadership-list">
      {leadershipRoles.map((item, index) => (
        <article className="leadership-entry" key={item.organization}>
          <div className="leadership-logo-wrapper">
            <img
              className="leadership-logo"
              src={item.image}
              alt={item.imageAlt}
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="leadership-copy">
            <p className="leadership-index">
              Experience {String(index + 1).padStart(2, "0")}
            </p>
            <h2>{item.organization}</h2>
            <p className="leadership-role">{item.role}</p>
            <p className="leadership-description">{item.description}</p>
          </div>
        </article>
      ))}
    </div>
  </main>
);

export default ExperienceLeadership;
