import type { Metadata } from 'next';
import PetMatchQuiz from './petmatch-quiz';

export const metadata: Metadata = {
  title: 'PetMatch',
  description: 'Explore pet categories that may fit your home, schedule, and preferences.',
};

export default function PetMatchPage() {
  return <PetMatchQuiz />;
}
