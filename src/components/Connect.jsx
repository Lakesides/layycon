import { ArrowUpRight } from 'lucide-react';

export default function Connect() {
  const socials = [
    {
      name: 'X (Twitter)',
      url: 'https://x.com/layycon',
    },
    {
      name: 'Telegram',
      url: 'https://t.me/Hen_cryptt',
    },
    {
      name: 'Discord',
      url: 'https://discord.gg/lakespeedd',
    },
  ];

  return (
    <section className="connect-section section-wrap" id="connect">
      <div className="section-label">
        <span>03</span>
        <span>LET'S CONNECT</span>
      </div>

      <div className="connect-content">
        <h2>
          Interesting people.<br />
          <span>Better conversations.</span>
        </h2>

        <div className="connect-bottom">
          <p>
            Building something, exploring an idea or simply
            want to connect? My DMs are open.
          </p>

          <div className="social-links">
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="social-link"
              >
                {social.name}
                <ArrowUpRight size={17} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

