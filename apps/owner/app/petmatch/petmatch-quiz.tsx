'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import Icon from '../ui/petista-icon';
import PetIllustration from '../pets/pet-illustration';

type AnswerKey =
  | 'preference'
  | 'space'
  | 'dailyTime'
  | 'activity'
  | 'aloneTime'
  | 'experience'
  | 'budget'
  | 'household';

type Answers = Record<AnswerKey, string>;
type PetCategory = 'dog' | 'cat' | 'bird' | 'fish' | 'small_mammal' | 'reptile' | 'amphibian' | 'other_exotic';

type QuizOption = {
  value: string;
  label: string;
  detail: string;
};

type QuizQuestion = {
  id: AnswerKey;
  title: string;
  description: string;
  options: QuizOption[];
};

const initialAnswers: Answers = {
  preference: '',
  space: '',
  dailyTime: '',
  activity: '',
  aloneTime: '',
  experience: '',
  budget: '',
  household: '',
};

const categoryOrder: PetCategory[] = [
  'dog',
  'cat',
  'bird',
  'fish',
  'small_mammal',
  'reptile',
  'amphibian',
  'other_exotic',
];

const categoryInfo: Record<PetCategory, { label: string; summary: string; care: string }> = {
  dog: {
    label: 'Dogs',
    summary: 'A social companion whose needs vary widely by individual, age, and breed.',
    care: 'Plan for daily exercise, training, companionship, routine veterinary care, and reliable care when you are away.',
  },
  cat: {
    label: 'Cats',
    summary: 'A companion that can live in many kinds of homes while still needing daily attention and enrichment.',
    care: 'Plan for daily interaction, litter care, enrichment, safe indoor spaces, and routine veterinary care.',
  },
  bird: {
    label: 'Birds',
    summary: 'A diverse group of intelligent animals with species-specific social and environmental needs.',
    care: 'Research the exact species first: noise, lifespan, social needs, space, diet, and specialist veterinary access differ substantially.',
  },
  fish: {
    label: 'Fish',
    summary: 'An aquarium can be rewarding, but healthy water conditions and setup matter as much as daily feeding.',
    care: 'Learn the needs of the exact species and aquarium size, including water cycling, filtration, testing, and ongoing maintenance.',
  },
  small_mammal: {
    label: 'Small mammals',
    summary: 'Rabbits, guinea pigs, hamsters, and other small mammals have very different care requirements.',
    care: 'Research the exact species, including enclosure space, social grouping, diet, enrichment, handling, and veterinary care.',
  },
  reptile: {
    label: 'Reptiles',
    summary: 'Reptile care depends on species-specific habitat, temperature, humidity, lighting, and diet.',
    care: 'Before choosing a species, confirm you can provide the correct enclosure, heating, UVB or lighting needs, food, and specialist care.',
  },
  amphibian: {
    label: 'Amphibians',
    summary: 'Amphibians often depend on carefully maintained environments and are not all suitable for handling.',
    care: 'Research exact habitat, humidity and water quality, safe handling, diet, sourcing, and specialist veterinary needs.',
  },
  other_exotic: {
    label: 'Other exotic pets',
    summary: 'This is a broad category; needs can be very different from one species to another.',
    care: 'Choose and research a specific species before deciding. Check legal requirements, specialist veterinary access, sourcing, and lifetime care needs.',
  },
};

const questions: QuizQuestion[] = [
  {
    id: 'preference',
    title: 'Which kind of companion interests you most?',
    description: 'Your preference is one signal in the results, not a promise that a particular pet will fit.',
    options: [
      { value: 'open', label: 'I am open to different kinds', detail: 'Show me a range of possibilities.' },
      { value: 'dog', label: 'Dogs', detail: 'Social companions with varied activity and care needs.' },
      { value: 'cat', label: 'Cats', detail: 'Independent in some ways, but still in need of daily care.' },
      { value: 'bird', label: 'Birds', detail: 'A diverse group with species-specific needs.' },
      { value: 'fish', label: 'Fish', detail: 'Aquarium care includes important habitat maintenance.' },
      { value: 'small_mammal', label: 'Small mammals', detail: 'Needs differ among rabbits, guinea pigs, hamsters, and others.' },
      { value: 'reptile', label: 'Reptiles', detail: 'Habitat conditions are specific to each species.' },
      { value: 'amphibian', label: 'Amphibians', detail: 'Often require carefully maintained environments.' },
      { value: 'other_exotic', label: 'Another exotic species', detail: 'Research the exact species and its specialist care.' },
    ],
  },
  {
    id: 'space',
    title: 'What kind of living space can you offer?',
    description: 'Think about usable space for an animal’s complete, safe habitat, not just your home’s size.',
    options: [
      { value: 'compact', label: 'Compact', detail: 'A smaller home or limited room for a habitat.' },
      { value: 'moderate', label: 'Moderate', detail: 'Some dedicated room for an enclosure or activity.' },
      { value: 'roomy', label: 'Roomy', detail: 'Plenty of room for a thoughtfully planned setup.' },
    ],
  },
  {
    id: 'dailyTime',
    title: 'How much time can you usually give to daily care?',
    description: 'Include feeding, cleaning, interaction, enrichment, exercise, and travel to care.',
    options: [
      { value: 'short', label: 'Under 30 minutes', detail: 'My daily time is limited.' },
      { value: 'some', label: 'Around 30–90 minutes', detail: 'I can make time for regular care and interaction.' },
      { value: 'ample', label: 'More than 90 minutes', detail: 'I have time for a substantial daily routine.' },
    ],
  },
  {
    id: 'activity',
    title: 'Which routine sounds most like yours?',
    description: 'Consider your typical week, not only your best day.',
    options: [
      { value: 'calm', label: 'Mostly calm', detail: 'I prefer quiet activities and time at home.' },
      { value: 'balanced', label: 'A mix of activity and downtime', detail: 'My routine varies but is fairly steady.' },
      { value: 'active', label: 'Often outdoors or active', detail: 'I enjoy regular movement and outdoor time.' },
    ],
  },
  {
    id: 'aloneTime',
    title: 'How long would a pet usually be without people at home?',
    description: 'Consider weekdays as well as weekends. Different animals have different social needs.',
    options: [
      { value: 'short', label: 'Usually under 4 hours', detail: 'Someone is around for much of the day.' },
      { value: 'medium', label: 'Usually 4–8 hours', detail: 'There is a regular stretch of time alone.' },
      { value: 'long', label: 'Often more than 8 hours', detail: 'Long periods alone are common.' },
    ],
  },
  {
    id: 'experience',
    title: 'How familiar are you with caring for pets?',
    description: 'It is fine to be new; some species simply require more preparation and specialist support.',
    options: [
      { value: 'new', label: 'I am new to pet care', detail: 'I am ready to learn and prepare.' },
      { value: 'some', label: 'I have some experience', detail: 'I have cared for a pet before.' },
      { value: 'experienced', label: 'I have substantial experience', detail: 'I am comfortable with ongoing care routines.' },
    ],
  },
  {
    id: 'budget',
    title: 'How would you describe your care budget?',
    description: 'Include setup, food, routine and emergency veterinary care, and care when you travel.',
    options: [
      { value: 'limited', label: 'I need to plan carefully', detail: 'Predictable costs and a savings plan matter.' },
      { value: 'moderate', label: 'I can cover regular costs', detail: 'I can budget for routine care and some setup.' },
      { value: 'flexible', label: 'I have room for higher costs', detail: 'I can plan for more substantial care needs.' },
    ],
  },
  {
    id: 'household',
    title: 'What is important about your household?',
    description: 'Introductions and supervision matter; no category is automatically safe with children or other pets.',
    options: [
      { value: 'quiet', label: 'A quieter household', detail: 'There are no young children or resident pets to consider.' },
      { value: 'children', label: 'Young children live here', detail: 'I can supervise and set clear boundaries.' },
      { value: 'other_pets', label: 'Other pets live here', detail: 'I can plan careful introductions and separate spaces.' },
      { value: 'both', label: 'Children and other pets live here', detail: 'I can supervise and manage separate spaces.' },
    ],
  },
];

function scoreCategory(category: PetCategory, answers: Answers) {
  let score = answers.preference === category ? 3 : 0;

  const scores: Record<PetCategory, Record<AnswerKey, Record<string, number>>> = {
    dog: {
      preference: {}, space: { compact: -2, moderate: 0, roomy: 2 }, dailyTime: { short: -2, some: 1, ample: 2 },
      activity: { calm: -1, balanced: 1, active: 2 }, aloneTime: { short: 1, medium: -1, long: -2 },
      experience: { new: -1, some: 0, experienced: 1 }, budget: {}, household: {},
    },
    cat: {
      preference: {}, space: { compact: 1, moderate: 1, roomy: 1 }, dailyTime: { short: 0, some: 1, ample: 1 },
      activity: { calm: 2, balanced: 1, active: 0 }, aloneTime: { short: 0, medium: 1, long: 1 },
      experience: { new: 1, some: 1, experienced: 1 }, budget: {}, household: {},
    },
    bird: {
      preference: {}, space: { compact: -1, moderate: 1, roomy: 2 }, dailyTime: { short: -2, some: 1, ample: 2 },
      activity: { calm: 0, balanced: 1, active: 1 }, aloneTime: { short: 1, medium: -1, long: -2 },
      experience: { new: -1, some: 0, experienced: 1 }, budget: {}, household: {},
    },
    fish: {
      preference: {}, space: { compact: 1, moderate: 1, roomy: 2 }, dailyTime: { short: 2, some: 1, ample: 1 },
      activity: { calm: 1, balanced: 0, active: 0 }, aloneTime: { short: 0, medium: 0, long: 0 },
      experience: { new: 0, some: 1, experienced: 1 }, budget: {}, household: {},
    },
    small_mammal: {
      preference: {}, space: { compact: -1, moderate: 1, roomy: 2 }, dailyTime: { short: -1, some: 1, ample: 2 },
      activity: { calm: 1, balanced: 1, active: 0 }, aloneTime: { short: 1, medium: -1, long: -1 },
      experience: { new: 0, some: 1, experienced: 1 }, budget: {}, household: {},
    },
    reptile: {
      preference: {}, space: { compact: 0, moderate: 1, roomy: 2 }, dailyTime: { short: 1, some: 1, ample: 1 },
      activity: { calm: 1, balanced: 0, active: 0 }, aloneTime: { short: 0, medium: 0, long: 0 },
      experience: { new: -1, some: 1, experienced: 1 }, budget: {}, household: {},
    },
    amphibian: {
      preference: {}, space: { compact: 0, moderate: 1, roomy: 2 }, dailyTime: { short: 1, some: 1, ample: 1 },
      activity: { calm: 1, balanced: 0, active: 0 }, aloneTime: { short: 0, medium: 0, long: 0 },
      experience: { new: -1, some: 1, experienced: 1 }, budget: {}, household: {},
    },
    other_exotic: {
      preference: {}, space: { compact: 0, moderate: 0, roomy: 1 }, dailyTime: { short: -1, some: 0, ample: 1 },
      activity: { calm: 0, balanced: 0, active: 0 }, aloneTime: { short: 0, medium: 0, long: 0 },
      experience: { new: -2, some: 0, experienced: 1 }, budget: {}, household: {},
    },
  };

  for (const key of ['space', 'dailyTime', 'activity', 'aloneTime', 'experience'] as const) {
    score += scores[category][key][answers[key]] ?? 0;
  }

  return score;
}

function getReasons(category: PetCategory, answers: Answers) {
  const reasons: string[] = [];
  if (answers.preference === category) reasons.push('This matches the type of pet you said interests you.');

  if (category === 'dog' && (answers.activity === 'active' || answers.dailyTime === 'ample')) {
    reasons.push('Your active routine or available daily time may suit a companion needing regular interaction.');
  } else if (category === 'cat' && (answers.space === 'compact' || answers.activity === 'calm')) {
    reasons.push('Your home setup or calmer routine is one signal in this category’s ranking.');
  } else if (category === 'bird' && answers.dailyTime === 'ample') {
    reasons.push('You indicated time for daily interaction, an important consideration for many birds.');
  } else if (category === 'fish' && answers.dailyTime === 'short') {
    reasons.push('Your available daily time is one reason this category ranks here; aquarium maintenance still takes planning.');
  } else if (category === 'small_mammal' && answers.space !== 'compact') {
    reasons.push('You indicated some room for a habitat, which is an important part of small-mammal care.');
  } else if (category === 'reptile' && answers.space !== 'compact') {
    reasons.push('You indicated room to plan a habitat; exact enclosure conditions depend on the species.');
  } else if (category === 'amphibian' && answers.space !== 'compact') {
    reasons.push('You indicated room to plan a habitat; water and environmental needs depend on the species.');
  } else if (category === 'other_exotic' && answers.experience === 'experienced') {
    reasons.push('Your prior experience is a helpful starting point for researching a specific species.');
  }

  if (reasons.length < 2) {
    reasons.push('This category ranked relatively well across the answers you gave.');
  }
  return reasons;
}

export default function PetMatchQuiz() {
  const [answers, setAnswers] = useState<Answers>(initialAnswers);
  const [step, setStep] = useState(0);
  const [complete, setComplete] = useState(false);
  const question = questions[step];
  const selected = answers[question.id];
  const results = categoryOrder
    .map((category, order) => ({ category, order, score: scoreCategory(category, answers) }))
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .slice(0, 3);

  function advance(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selected) return;
    if (step === questions.length - 1) {
      setComplete(true);
      return;
    }
    setStep((current) => current + 1);
  }

  function restart() {
    setAnswers(initialAnswers);
    setStep(0);
    setComplete(false);
  }

  return (
    <main className="petmatch-page">
      <header className="petmatch-header">
        <Link className="public-brand" href="/">
          <span className="brand-symbol"><Icon name="paw" /></span>
          PETISTA
        </Link>
        <Link className="petmatch-home-link" href="/">Back to home</Link>
      </header>

      <section className="petmatch-main" aria-labelledby="petmatch-title">
        <div className="petmatch-heading">
          <p className="eyebrow">A thoughtful place to begin</p>
          <h1 id="petmatch-title">Find a companion that may fit your life.</h1>
          <p>This short, rule-based quiz helps you explore pet categories using your preferences and routine. It is a starting point for research, not a guarantee or a substitute for species-specific advice.</p>
        </div>

        {!complete ? (
          <section className="petmatch-quiz-card" aria-label="PetMatch quiz">
            <div className="petmatch-progress-row">
              <span aria-live="polite">Step {step + 1} of {questions.length}</span>
              <span>{Math.round(((step + 1) / questions.length) * 100)}% complete</span>
            </div>
            <progress className="petmatch-progress" max={questions.length} value={step + 1} aria-label={`Step ${step + 1} of ${questions.length}`} />

            <form onSubmit={advance}>
              <fieldset className="petmatch-question">
                <legend>{question.title}</legend>
                <p>{question.description}</p>
                <div className="petmatch-options">
                  {question.options.map((option) => (
                    <label className={`petmatch-option${selected === option.value ? ' is-selected' : ''}`} key={option.value}>
                      <input
                        type="radio"
                        name={question.id}
                        value={option.value}
                        checked={selected === option.value}
                        onChange={() => setAnswers((current) => ({ ...current, [question.id]: option.value }))}
                      />
                      <span className="petmatch-option-copy">
                        <strong>{option.label}</strong>
                        <small>{option.detail}</small>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="petmatch-controls">
                <button className="petista-button petista-button-secondary" type="button" onClick={() => setStep((current) => Math.max(0, current - 1))} disabled={step === 0}>
                  Previous
                </button>
                <button className="petista-button petista-button-primary" type="submit" disabled={!selected}>
                  {step === questions.length - 1 ? 'See my matches' : 'Continue'}
                  <Icon name="arrow" />
                </button>
              </div>
            </form>
            <p className="petmatch-privacy"><Icon name="shield" /> Your answers stay in this page and are not saved to your account.</p>
          </section>
        ) : (
          <section className="petmatch-results" aria-labelledby="petmatch-results-title">
            <div className="petmatch-results-heading">
              <p className="eyebrow">Your starting points</p>
              <h2 id="petmatch-results-title">Explore these pet categories</h2>
              <p>The ranking compares your preference, space, daily time, activity, time alone, and experience. Budget and household answers appear as planning notes, not ranking factors. A high ranking does not mean a pet is low-maintenance or guaranteed to be a match.</p>
            </div>
            <div className="petmatch-result-list">
              {results.map(({ category }, index) => (
                <article className="petmatch-result-card" key={category}>
                  <div className="petmatch-result-topline">
                    <PetIllustration species={category} />
                    <span className="petmatch-rank">Option {index + 1}</span>
                  </div>
                  <h3>{categoryInfo[category].label}</h3>
                  <p>{categoryInfo[category].summary}</p>
                  <h4>Why it appeared</h4>
                  <ul>
                    {getReasons(category, answers).map((reason) => <li key={reason}>{reason}</li>)}
                  </ul>
                  <h4>Care to research</h4>
                  <p>{categoryInfo[category].care}</p>
                </article>
              ))}
            </div>
            {answers.budget === 'limited' && (
              <p className="petmatch-budget-note" role="note">You said you need to plan costs carefully. Every pet can have setup, ongoing, and unexpected care costs; research lifetime expenses before deciding.</p>
            )}
            {(answers.household === 'children' || answers.household === 'other_pets' || answers.household === 'both') && (
              <p className="petmatch-household-note" role="note">Your household includes children and/or other pets. Plan introductions, supervision, safe separation, and species-specific handling before bringing an animal home.</p>
            )}
            <div className="petmatch-responsibility" id="responsible-ownership">
              <h3>Before bringing a pet home</h3>
              <p>Research the exact species and individual animal, confirm you can meet its lifetime needs, check local rules and housing requirements, locate appropriate veterinary care, and consider adoption or responsible sourcing. Animals are individuals; this quiz cannot assess temperament, health, or household safety.</p>
            </div>
            <div className="petmatch-controls petmatch-result-controls">
              <button className="petista-button petista-button-secondary" type="button" onClick={restart}>Start over</button>
              <Link className="petista-button petista-button-primary" href="/register">Create a PETISTA account <Icon name="arrow" /></Link>
            </div>
            <p className="petmatch-privacy"><Icon name="shield" /> Results are temporary and are not saved to your account.</p>
          </section>
        )}
      </section>
    </main>
  );
}
