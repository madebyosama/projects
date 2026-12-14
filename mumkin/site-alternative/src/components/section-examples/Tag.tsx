import './shared.css';

// The numbered label on each example: pick by number. `from` names the awwwards site the pattern came from.
export function Tag({ n, idea, from }: { n: string; idea: string; from?: string }) {
  return <p className="sx-tag"><b>{n}</b><span>{idea}</span>{from && <small>Pattern from: {from}</small>}</p>;
}

// Header above each section's three examples: what is there today and why the section exists at all.
export function Group({ n, name, now, why, children }: { n: number; name: string; now: string; why: string; children: React.ReactNode }) {
  return (
    <div className="sx-group" id={`s${n}`}>
      <div className="sx-group-head"><div className="wrap">
        <span className="mk-eyebrow">Section {n}</span>
        <h2>{name}</h2>
        <p><b>Today:</b> {now}</p>
        <p><b>Why it exists:</b> {why}</p>
      </div></div>
      {children}
    </div>
  );
}
