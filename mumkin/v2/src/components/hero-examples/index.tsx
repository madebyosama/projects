// Hero examples stacked on the home page for review. To drop one, remove its folder and its line here;
// to drop all, delete this folder and <HeroExamples /> in app/page.tsx.
import ConceptA from './concept-a/ConceptA';
import ConceptB from './concept-b/ConceptB';
import ConceptC from './concept-c/ConceptC';
import ConceptD from './concept-d/ConceptD';
import ConceptE from './concept-e/ConceptE';
import ConceptF from './concept-f/ConceptF';

export default function HeroExamples() {
  return <><ConceptA /><ConceptB /><ConceptC /><ConceptD /><ConceptE /><ConceptF /></>;
}
