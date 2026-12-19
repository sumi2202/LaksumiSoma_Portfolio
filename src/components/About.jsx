import CodeEditorIllustration from "./CodeEditorIllustration";

function About() {
  return (
    <section id="about">
      <div id="about-container">
        <div className="about-text">
          <h2>About Me</h2>
          <p>
            I&apos;m an aspiring AI/ML and full-stack developer who loves
            building software with React, TypeScript, Node.js, and Python. I
            have a B.Eng. in Software Engineering from Ontario Tech, and I&apos;m
            now taking Seneca&apos;s postgraduate certificate in AI to go deeper
            into machine learning. Previously, I built AI-powered hiring tools
            as a full-stack developer at Career Advance. I like taking messy,
            tedious problems and turning them into software that&apos;s simple
            to use, and I&apos;m looking for a full-stack or AI/ML engineering
            role where I can keep shipping things people actually use.
          </p>
        </div>

        <CodeEditorIllustration />
      </div>
    </section>
  );
}

export default About;
