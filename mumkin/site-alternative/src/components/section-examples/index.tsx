// Home page section examples, numbered for review on /sections. To drop a section's examples, remove its folder and its line here.
import HeroExamples from '../hero-examples';
import { Group } from './Tag';
import Paths from './s02-paths/Paths';
import Areas from './s03-areas/Areas';
import Coaches from './s04-coaches/Coaches';
import Watch from './s05-watch/Watch';
import How from './s06-how/How';
import Business from './s07-business/Business';
import Quotes from './s08-quotes/Quotes';
import Learn from './s09-learn/Learn';
import Closing from './s10-closing/Closing';
import NewIdeas from './s11-new/NewIdeas';

export const toc: [number, string][] = [[1, 'Hero'], [2, 'Three ways in'], [3, 'Coaching areas'], [4, 'Coaches'], [5, 'Videos'], [6, 'How it works'], [7, 'Organisations'], [8, 'Client words'], [9, 'Workshops & books'], [10, 'Closing'], [11, 'New: questions'], [12, 'New: free first call'], [13, 'New: coaching vs. advice']];

export default function SectionExamples() {
  return (
    <>
      <Group n={1} name="Hero" now="Concept E (video) is live above the original hero."
        why="Says in one look what Mumkin is, who it’s for, and the one next step. The five concepts made earlier are below, labelled A to E; pick one as 1.A to 1.E.">
        <HeroExamples />
      </Group>
      <Paths /><Areas /><Coaches /><Watch /><How /><Business /><Quotes /><Learn /><Closing /><NewIdeas />
    </>
  );
}
