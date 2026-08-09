import "./Achievements.scss";
import { assetUrl } from "../../utils/assets";

const achievements = [
  {
    metric: "1956",
    title: "Maximum LeetCode Rating",
    paragraphs: [
      "Reached a maximum LeetCode rating of 1956, placing in the top 3.3% of problem solvers on the platform.",
    ],
    images: [
      {
        src: assetUrl("/images/achievements/leetcode-profile.png"),
        alt: "LeetCode profile showing a 1956 contest rating and top 3.3% ranking",
      },
    ],
  },
  {
    metric: "Knight",
    title: "LeetCode Knight Badge",
    paragraphs: [
      "Earned the Knight badge on LeetCode, placing among the top competitive programmers on the platform.",
    ],
    images: [
      {
        src: assetUrl("/images/achievements/leetcode-knight.png"),
        alt: "LeetCode Knight badge achievement",
      },
    ],
  },
  {
    metric: "Top 0.7%",
    title: "LeetCode Weekly Contest 493",
    paragraphs: [
      "Finished 289th among 41,000+ participants, placing in the top 0.7% globally.",
    ],
    images: [
      {
        src: assetUrl("/images/achievements/weekly-contest-493.png"),
        alt: "LeetCode Weekly Contest 493 ranking showing global rank 289",
      },
    ],
  },
  {
    metric: "2nd Place",
    title: "INSTRUO'25 Hackathon — IIEST Shibpur",
    paragraphs: [
      "Secured second place in the hackathon at IIEST Shibpur, working with a team to build and present a technical solution.",
    ],
  },
  {
    metric: "500+",
    title: "Problems Solved",
    paragraphs: [
      "Solved 500+ problems across LeetCode and CodeChef, strengthening my problem-solving skills and understanding of data structures and algorithms.",
    ],
  },
  {
    metric: "365 Days",
    title: "365 Days of Consistency",
    paragraphs: [
      "365 days. One streak. Countless problems.",
      "Completed 365 consecutive days of coding on LeetCode — a journey that taught me that consistency beats intensity and that showing up every day is what builds real progress.",
    ],
    images: [
      {
        src: assetUrl("/images/achievements/leetcode-365-days.png"),
        alt: "LeetCode 365 Days badge achievement",
      },
    ],
  },
];

const Achievements = () => (
  <main className="achievements-container">
    {achievements.map((achievement, index) => (
      <article
        className={`achievement-entry${
          achievement.images ? " achievement-entry--with-images" : ""
        }`}
        key={achievement.title}
      >
        <div className="achievement-copy">
          <p className="achievement-index">
            Achievement {String(index + 1).padStart(2, "0")}
          </p>
          <p className="achievement-metric">{achievement.metric}</p>
          <h2 className="achievement-title">{achievement.title}</h2>
          <div className="achievement-description">
            {achievement.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        {achievement.images && (
          <div className="achievement-images">
            {achievement.images.map((image) => (
              <div className="achievement-image-wrapper" key={image.src}>
                <img
                  className="achievement-image"
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ))}
          </div>
        )}
      </article>
    ))}
  </main>
);

export default Achievements;
