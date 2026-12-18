import { useState, useEffect } from "react";

function getDriveId(url) {
  const m =
    url.match(/drive\.google\.com\/file\/d\/([\w-]+)/) ||
    url.match(/drive\.google\.com\/(?:open|uc)\?.*id=([\w-]+)/);
  return m ? m[1] : null;
}

function imageSrc(url) {
  const id = getDriveId(url);
  return id ? `https://lh3.googleusercontent.com/d/${id}` : url;
}

function DriveVideoThumbnail({ driveId, title }) {
  const [thumbFailed, setThumbFailed] = useState(false);
  const viewUrl = `https://drive.google.com/file/d/${driveId}/view`;
  const thumbUrl = `https://drive.google.com/thumbnail?id=${driveId}&sz=w800`;

  return (
    <a
      href={viewUrl}
      target="_blank"
      rel="noreferrer"
      className="project-video project-video-link"
      aria-label={`Watch ${title} demo video (opens in a new tab)`}
    >
      {!thumbFailed ? (
        <img
          src={thumbUrl}
          alt={`${title} demo video thumbnail`}
          loading="lazy"
          decoding="async"
          className="project-video-thumb"
          onError={() => setThumbFailed(true)}
        />
      ) : (
        <span className="project-video-fallback">Watch demo video</span>
      )}
      <span className="project-video-overlay" aria-hidden="true">
        <span className="project-video-play">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5.5v13l10.5-6.5L8 5.5z" />
          </svg>
        </span>
      </span>
    </a>
  );
}

function VideoPlayer({ src, title }) {
  const driveId = getDriveId(src);
  if (driveId) {
    return <DriveVideoThumbnail driveId={driveId} title={title} />;
  }

  const yt = src.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]+)/);
  if (yt) {
    return (
      <iframe
        src={`https://www.youtube.com/embed/${yt[1]}`}
        title="Project demo"
        allowFullScreen
        className="project-video"
      />
    );
  }

  return <video src={src} controls preload="metadata" className="project-video" />;
}

function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("/api/projects")
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(setProjects)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading projects...</p>;
  if (error) return <p>Couldn't load projects.</p>;

  return (
    <section id="projects">
      <h2>My Projects</h2>
      <div id="project-container">
        {projects.map((project) => (
          <article key={project._id} className="project-card">
            {project.video && (
              <VideoPlayer src={project.video} title={project.title} />
            )}

            {project.images?.length > 0 && (
              <div className="project-images">
                {project.images.map((img) => (
                  <img key={img} src={imageSrc(img)} alt={project.title} loading="lazy" />
                ))}
              </div>
            )}

            <div className="project-body">
              {project.badge && <span className="project-badge">★ {project.badge}</span>}
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              {project.role && <p className="project-role">{project.role}</p>}

              <div className="stack">
                {project.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-actions">
                {project.liveUrl && (
                  <a
                    className="project-link project-link-primary"
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Live Demo →
                  </a>
                )}
                <a
                  className="project-link"
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  View on GitHub →
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
