import "./Education.scss";
import { assetUrl } from "../../utils/assets";

const Education = () => (
  <div className="education-container">
    <section className="education-entry">
      <div className="education-image-wrapper">
        <img
          src={assetUrl("/images/education-school.png")}
          alt="Hooghly Collegiate School campus"
          className="education-image"
        />
      </div>

      <h2 className="education-section-header">Hooghly Collegiate School</h2>

      <div className="education-facts" aria-label="School results">
        <p>
          <span>Higher Secondary</span>
          Science, WBCHSE | 2022 | 90%
        </p>
        <p>
          <span>Secondary</span>
          WBBSE | 2020 | 91%
        </p>
      </div>

      <div className="education-copy">
        <p>
          My school years at <strong>Hooghly Collegiate School</strong> were
          shaped by a peaceful environment, supportive teachers, good friends,
          and a lot of time spent outdoors. Located beside the
          <strong> Ganges</strong>, the school had an atmosphere that made
          everyday life feel a little different - from playing in the
          playground during tiffin breaks to spending time with friends after
          classes.
        </p>
        <p>
          Beyond academics, I explored different interests throughout school. I
          participated in <strong>debating competitions</strong>, represented
          the school in <strong>cricket</strong>, took part in
          <strong> cultural activities</strong>, including playing the guitar,
          and participated in
          <strong> science exhibitions from classes 9 to 12</strong>.
        </p>
        <p>
          One of the moments I&apos;m particularly proud of was receiving the
          <strong> &quot;Most Obedient Student of the School&quot; award in Class 8</strong>.
        </p>
        <p>
          Looking back, school was less about a particular subject and more
          about building my character. It taught me discipline, consistency,
          teamwork, and the importance of balancing studies with activities
          outside the classroom. Cricket taught me to work with a team,
          competitions taught me to perform under pressure, and my teachers
          taught me the value of being responsible and curious.
        </p>
        <p>
          Those experiences continue to influence the way I approach learning
          and challenges today.
        </p>
      </div>
    </section>

    <section className="education-entry">
      <div className="education-image-wrapper">
        <img
          src={assetUrl("/images/education-college.jpg")}
          alt="IIEST Shibpur entrance"
          className="education-image"
        />
      </div>

      <h2 className="education-section-header">
        Indian Institute of Engineering Science and Technology, Shibpur
      </h2>

      <div className="education-facts" aria-label="College course details">
        <p>
          <span>Degree</span>
          B.Tech in Mechanical Engineering
        </p>
        <p>
          <span>Study period</span>
          2024 - 2028 | CGPA: 7.09
        </p>
      </div>

      <div className="education-copy">
        <p>
          I joined the
          <strong>
            {" "}Indian Institute of Engineering Science and Technology,
            Shibpur
          </strong>{" "}
          to pursue a <strong>B.Tech in Mechanical Engineering</strong>. My
          choice of branch wasn&apos;t driven by a specific childhood ambition
          to become a mechanical engineer. What attracted me more strongly was
          the institution itself - its long legacy, accomplished alumni, strong
          peer network, and vibrant student culture.
        </p>
        <p>
          My experience at IIEST has been a combination of academics,
          experimentation, and discovering what I genuinely enjoy. The
          <strong> supportive senior community and strong club culture</strong>
          have given me opportunities to explore areas well beyond my academic
          curriculum.
        </p>
        <p>
          During college, I gradually found myself becoming increasingly
          interested in
          <strong>
            {" "}programming, data structures and algorithms, web development,
            and AI/ML
          </strong>
          . What started as an interest in coding eventually became something I
          wanted to pursue seriously.
        </p>
        <p>
          I&apos;ve been involved in coding communities and competitive
          programming, participated in hackathons, worked on full-stack and AI
          projects, and explored different areas of software engineering. I&apos;m
          also involved in student activities and organizations such as
          <strong> CodeIIEST and REBECA</strong>, which have helped me develop
          collaboration, communication, and organizational skills.
        </p>
        <p>
          The interesting part of my college journey is that
          <strong>
            {" "}Mechanical Engineering and Software Development may look like
            two completely different paths, but for me, college gave me the
            freedom to explore both
          </strong>
          . Mechanical engineering taught me to approach problems
          systematically, while programming gave me a medium through which I
          could build and experiment with ideas.
        </p>
        <p>
          I&apos;m still studying Mechanical Engineering, but over time I&apos;ve
          become increasingly certain that
          <strong>
            {" "}software development and AI are the areas I want to build my
            career around
          </strong>
          .
        </p>
      </div>
    </section>
  </div>
);

export default Education;
