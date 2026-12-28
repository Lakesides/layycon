import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <div className="hero-kicker"><span className="status-dot" /> A PERSONAL SPACE ON THE INTERNET</div>
        <p className="hero-intro">WEB3&nbsp; / &nbsp;TECH&nbsp; / &nbsp;CREATIVITY</p>
        <h1>Curious by nature.<br /><span>Building what's next.</span></h1>
        <p className="hero-description">
          My name is Henry (@layycon), and I'm passionate about exploring Web3, bringing ideas to life through digital experiences, and connecting with people shaping what comes next across the ecosystem.
        </p>
        <div className="hero-actions">
          <a className="hero-primary" href="#about">Get to know me <ArrowDownRight size={16} /></a>
          <a className="hero-secondary" href="https://x.com/layycon" target="_blank" rel="noreferrer">
            Find me on X <ArrowUpRight size={16} />
          </a>
        </div>
      </div>

      <div className="hero-visual" aria-label="Layycon profile illustration">
        <div className="portrait-orbit orbit-one" />
        <div className="portrait-orbit orbit-two" />
        <div className="portrait-card">
          <img src="/layycon-pfp.png" alt="Layycon illustrated profile picture" />
        </div>
        <span className="visual-index">01 — THE PERSON BEHIND THE HANDLE</span>
        <span className="visual-cross cross-one" aria-hidden="true">+</span>
        <span className="visual-cross cross-two" aria-hidden="true">+</span>
      </div>

      <div className="hero-bottomline">
        <span>INDEPENDENT THINKING. CONTINUOUS BUILDING.</span>
        <span className="scroll-note">SCROLL TO EXPLORE <span className="scroll-line" /></span>
      </div>
    </section>
  );
}
