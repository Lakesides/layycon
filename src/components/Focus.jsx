import { ArrowUpRight, Blocks, Code2, Compass, Lightbulb } from 'lucide-react';

const areas = [
  { number: '01', title: 'Web3 & blockchain', description: 'Exploring decentralised technology, protocols and emerging ecosystems.', icon: Blocks },
  { number: '02', title: 'Building', description: 'Turning ideas into useful products, experiments and digital experiences.', icon: Code2 },
  { number: '03', title: 'Discovery', description: 'Finding interesting projects, people and opportunities across the space.', icon: Compass },
  { number: '04', title: 'Learning in public', description: 'Sharing useful thoughts, lessons and observations from the journey.', icon: Lightbulb },
];

export default function Focus() {
  return (
    <section className="content-section focus-section section-wrap" id="focus">
      <div className="section-label"><span>02</span><span>AREAS OF INTEREST</span></div>
      <div className="focus-heading">
        <h2>What keeps<br />me curious.</h2>
        <p>A few of the directions I find myself exploring. Always learning, always open to what's next.</p>
      </div>
      <div className="focus-grid">
        {areas.map(({ number, title, description, icon: Icon }) => (
          <article className="focus-card" key={number}>
            <div className="card-top"><span>{number}</span><Icon size={21} strokeWidth={1.5} /></div>
            <div><h3>{title}</h3><p>{description}</p></div>
            <ArrowUpRight className="card-arrow" size={18} />
          </article>
        ))}
      </div>
    </section>
  );
}
