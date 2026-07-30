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
          <div className="hero-grid" aria-hidden="true" />
          <p className="hero-meta">李雨纤 · 中央美术学院</p>
          <h1>PORT<br />FOLIO</h1>
          <div className="hero-foot">
            <p>Visual communication, editorial content and spatial design.</p>
            <a href="#works" className="round-link" aria-label="查看作品">↓</a>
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
