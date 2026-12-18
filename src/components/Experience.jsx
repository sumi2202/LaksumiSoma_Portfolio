import { useState, useEffect } from "react";

function formatDateRange(startDate, endDate) {
  return `${startDate} – ${endDate ?? "Present"}`;
}

function Experience() {
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("/api/experiences")
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(setExperiences)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading experience...</p>;
  if (error) return <p>Couldn't load experience.</p>;

  return (
    <section id="experience">
      <h2>Experience</h2>
      <div id="experience-container">
        {experiences.map((item) => (
          <article key={item._id} className="education-card experience-card">
            <div className="education-header">
              <div>
                <h3>{item.role}</h3>
                <p className="experience-company">{item.company}</p>
              </div>
              <span className="education-dates">
                {formatDateRange(item.startDate, item.endDate)}
              </span>
            </div>

            {item.bullets?.length > 0 && (
              <ul>
                {item.bullets.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            )}

            {item.tech?.length > 0 && (
              <div className="stack experience-stack">
                {item.tech.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export default Experience;
