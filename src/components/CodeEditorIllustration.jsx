// Adapted from "Editor illustration" by Klare (CodePen), MIT license
import { useEffect, useRef, useState } from "react";

function GearIcon() {
  return (
    <svg
      className="ce-icon"
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="currentColor"
      focusable="false"
    >
      <path d="M19.14 12.94c.04-.31.06-.63.06-.94s-.02-.63-.06-.94l2.03-1.58a.5.5 0 0 0 .12-.64l-1.92-3.32a.5.5 0 0 0-.6-.22l-2.39.96a7.03 7.03 0 0 0-1.62-.94l-.36-2.54a.5.5 0 0 0-.49-.42h-3.84a.5.5 0 0 0-.49.42l-.36 2.54c-.58.23-1.12.54-1.62.94l-2.39-.96a.5.5 0 0 0-.6.22L2.71 8.84a.5.5 0 0 0 .12.64l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94l-2.03 1.58a.5.5 0 0 0-.12.64l1.92 3.32c.13.22.39.31.6.22l2.39-.96c.5.4 1.04.72 1.62.94l.36 2.54c.04.24.25.42.49.42h3.84c.24 0 .45-.18.49-.42l.36-2.54c.58-.22 1.12-.54 1.62-.94l2.39.96c.22.09.47 0 .6-.22l1.92-3.32a.5.5 0 0 0-.12-.64l-2.03-1.58zM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2z" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg
      className="ce-icon"
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="currentColor"
      focusable="false"
    >
      <path d="M6.7 8.7a1 1 0 0 1 1.4 0L12 12.6l3.9-3.9a1 1 0 1 1 1.4 1.4l-4.6 4.6a1 1 0 0 1-1.4 0L6.7 10.1a1 1 0 0 1 0-1.4z" />
    </svg>
  );
}

function WindowHeader({ title }) {
  return (
    <div className="ce-window-header">
      <div className="ce-window-title">
        <GearIcon />
        <span>{title}</span>
      </div>
      <ChevronIcon />
    </div>
  );
}

function CodeEditorIllustration() {
  const containerRef = useRef(null);
  const [hasPlayed, setHasPlayed] = useState(
    () => typeof IntersectionObserver === "undefined"
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el || hasPlayed) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasPlayed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasPlayed]);

  return (
    <div
      ref={containerRef}
      className={`ce-illustration${hasPlayed ? " ce-is-visible" : ""}`}
      aria-hidden="true"
    >
      <div className="ce-editor-bg" />

      <div className="ce-windows">
        {/* HTML window (static) */}
        <div className="ce-window ce-window-html">
          <WindowHeader title="HTML" />
          <div className="ce-code ce-code-static">
            <span className="ce-plain">&lt;</span>
            <span className="ce-tag">engineer</span>{" "}
            <span className="ce-prop">name</span>
            <span className="ce-plain">=</span>
            <span className="ce-str">&quot;Laksumi&quot;</span>{" "}
            <span className="ce-prop">city</span>
            <span className="ce-plain">=</span>
            <span className="ce-str">&quot;Toronto&quot;</span>
            <span className="ce-plain">&gt;&lt;/</span>
            <span className="ce-tag">engineer</span>
            <span className="ce-plain">&gt;</span>
          </div>
        </div>

        {/* CSS window (types out line by line once scrolled into view) */}
        <div className="ce-window ce-window-css">
          <WindowHeader title="CSS" />
          <div className="ce-code ce-code-css">
            <span
              className="ce-line"
              style={{ "--chars": 10, "--delay": "0.15s", "--duration": "0.8s" }}
            >
              <span className="ce-tag">.laksumi</span>
              <span className="ce-plain"> {"{"}</span>
            </span>

            <span
              className="ce-line ce-indent"
              style={{ "--chars": 31, "--delay": "1.0s", "--duration": "1.6s" }}
            >
              <span className="ce-prop">stack</span>
              <span className="ce-plain">: </span>
              <span className="ce-val">react</span>
              <span className="ce-plain">, </span>
              <span className="ce-val">typescript</span>
              <span className="ce-plain">, </span>
              <span className="ce-val">node</span>
              <span className="ce-plain">;</span>
            </span>

            <span
              className="ce-line ce-indent"
              style={{ "--chars": 25, "--delay": "2.65s", "--duration": "1.3s" }}
            >
              <span className="ce-prop">focus</span>
              <span className="ce-plain">: </span>
              <span className="ce-val">full-stack</span>
              <span className="ce-plain">, </span>
              <span className="ce-val">ai/ml</span>
              <span className="ce-plain">;</span>
            </span>

            <span
              className="ce-line ce-indent"
              style={{ "--chars": 27, "--delay": "4.0s", "--duration": "1.4s" }}
            >
              <span className="ce-prop">learning</span>
              <span className="ce-plain">: </span>
              <span className="ce-val">machine-learning</span>
              <span className="ce-plain">;</span>
            </span>

            <span
              className="ce-line ce-indent ce-line-last"
              style={{ "--chars": 23, "--delay": "5.45s", "--duration": "1.25s" }}
            >
              <span className="ce-prop">status</span>
              <span className="ce-plain">: </span>
              <span className="ce-val">open-to-work</span>
              <span className="ce-plain">; {"}"}</span>
            </span>
          </div>
        </div>

        {/* JS window (static) */}
        <div className="ce-window ce-window-js">
          <WindowHeader title="JS" />
          <div className="ce-code ce-code-static">
            <div className="ce-static-line">
              <span className="ce-prop">const</span>{" "}
              <span className="ce-plain">currently = [</span>
              <span className="ce-str">&apos;Seneca AI&apos;</span>
              <span className="ce-plain">, </span>
              <span className="ce-str">&apos;Full-Stack &amp; ML&apos;</span>
              <span className="ce-plain">];</span>
            </div>
            <div className="ce-static-line">
              <span className="ce-comment">// always building something</span>
            </div>
            <div className="ce-static-line">
              <span className="ce-prop">function</span>{" "}
              <span className="ce-tag">build</span>
              <span className="ce-plain">() {"{}"}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CodeEditorIllustration;
