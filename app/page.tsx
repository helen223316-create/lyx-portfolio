import Link from "next/link";
import { projects } from "./projects/data";
import { ContactActions } from "./ContactActions";
import { WorksGallery } from "./WorksGallery";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">跳到主要内容</a>
      <header className="site-header">
        <Link className="wordmark" href="/">LYX / PORTFOLIO</Link>
        <nav aria-label="主导航">
          <a href="#works">Works</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="main">
        <section className="hero">
          <div className="poster-title" aria-label="Portfolio">
            <span>PORT</span><span>FOLIO</span>
          </div>
          <p className="hero-meta">李雨纤<br />中央美术学院 · 美术学</p>
          <p className="poster-year">2026</p>

          <div className="doodle doodle-frame" aria-hidden="true">
            <svg viewBox="0 0 360 270">
              <path d="M22 39C92 22 253 22 332 42L325 229C247 248 103 250 28 225Z" />
              <path d="M42 58C115 45 247 45 308 60L304 208C228 219 112 221 49 205Z" />
              <path className="doodle-fill-yellow" d="M48 41l12 17 15-21 15 18 16-21 16 18 17-20 17 19 18-18 18 18 18-17 17 20 19-15 15 21 21-12 11 24" />
            </svg>
          </div>

          <div className="doodle doodle-camera" aria-hidden="true">
            <svg viewBox="0 0 230 180">
              <path className="doodle-fill-blue" d="M22 43C60 18 172 20 209 49L199 150C149 169 75 166 27 145Z" />
              <path d="M48 62h134v79H48zM78 62l13-22h49l14 22M115 79c23 0 42 16 42 35s-19 34-42 34-41-15-41-34 18-35 41-35Z" />
              <path d="M105 94c15-4 30 5 33 18 3 14-7 25-23 25-15 0-25-9-23-22 1-10 5-17 13-21Z" />
            </svg>
          </div>

          <div className="doodle doodle-books" aria-hidden="true">
            <svg viewBox="0 0 260 190">
              <path d="M31 142c46 8 141 8 197-4l3 25c-58 13-155 13-202 4ZM46 105c43 4 130 3 169-5l7 38c-52 10-134 10-180 3ZM66 66c42 5 100 3 132-3l10 37c-40 8-120 10-158 4ZM81 32c28 3 74 3 103-2l8 33c-34 6-91 8-122 3Z" />
              <path className="doodle-fill-yellow" d="M50 113c45 5 119 3 163-5l4 22c-48 9-124 9-171 3Z" />
            </svg>
          </div>

          <div className="doodle doodle-people" aria-hidden="true">
            <svg viewBox="0 0 370 250">
              <path d="M63 84c18-2 31 10 30 27-1 15-12 25-27 25-17 0-29-10-29-25 0-14 10-25 26-27Zm-6 52-15 85m44-85 14 84m-49-44 43 1M300 70c17-3 30 8 31 24 1 15-9 26-25 27-16 1-28-8-29-23-1-14 8-25 23-28Zm-1 52-5 93m34-98 9 91m-41-38 39-6M92 150c53-79 127-79 190-18M84 146c55 14 126 9 201-19" />
              <path className="doodle-fill-blue" d="M143 135c18-24 61-28 88-10l-2 57c-30 13-66 14-91 1Z" />
              <path d="M167 120c1-17 13-30 29-30 18 0 30 14 29 31m-58 0 30 35 28-35" />
            </svg>
          </div>

          <div className="doodle doodle-marks" aria-hidden="true">
            <span>✳</span><span>×</span><span>○</span><span>＋</span>
          </div>

          <div className="hero-foot">
            <a href="#works" className="poster-entry">
              <span>SELECTED<br />WORKS</span>
              <b aria-hidden="true">↓</b>
            </a>
          </div>
        </section>

        <section className="works-section" id="works">
          <div className="section-intro">
            <h2>Selected Works</h2>
            <p>全部项目 / 2022–2026</p>
          </div>
          <WorksGallery projects={projects} />
        </section>

        <section className="contact-section" id="contact">
          <p>Available for opportunities</p>
          <h2>Let’s work<br />together.</h2>
          <ContactActions />
        </section>
      </main>

      <footer>
        <span>© 2026 李雨纤</span>
        <a href="#main">Back to top ↑</a>
      </footer>
    </>
  );
}
