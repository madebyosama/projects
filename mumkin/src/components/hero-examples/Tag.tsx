import './shared.css';

// Small label naming each example while they are reviewed.
export default function Tag({ name, idea }: { name: string; idea: string }) {
  return <p className="hc-tag"><b>Concept {name}</b> {idea}</p>;
}
