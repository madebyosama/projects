'use client';
import { useState } from 'react';
import Icon from '@/components/Icon';

// What leaders tell us in a first conversation, and what changes. Tap a row to see the change.
const rows: [string, string, string][] = [
  ['“He was our best engineer. Now he manages people, and he’s struggling.”', 'He leads his team now, not only the work.', 'Coaching for new leaders'],
  ['“We announced the change six months ago. Nothing has moved.”', 'People understand the change, and carry it themselves.', 'Change that sticks'],
  ['“The teams don’t talk to each other. Every decision lands on my desk.”', 'Teams settle things between themselves.', 'Team coaching'],
  ['“Our managers direct. They don’t develop anyone.”', 'Managers who grow their people.', 'A coaching culture'],
  ['“The big decision is mine, and there’s no one to think it through with.”', 'A senior coach to think it through with, in confidence.', 'Executive coaching'],
];

export default function Heard() {
  const [fixed, setFixed] = useState<number[]>([]);
  return (
    <ul className="heard">
      {rows.map(([problem, change, label], i) => {
        const on = fixed.includes(i);
        return (
          <li key={label}>
            <button type="button" aria-pressed={on} onClick={() => setFixed(on ? fixed.filter((x) => x !== i) : [...fixed, i])}>
              <Icon name={on ? 'check' : 'ban'} />
              <span className="heard-text">{on ? change : problem}</span>
              <span className="heard-label">{label}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
