import Link from 'next/link';
import Icon from './ui/petista-icon';
import PetIllustration from './pets/pet-illustration';

const petmatchSpecies = [
  ['dog', 'Dog'],
  ['cat', 'Cat'],
  ['bird', 'Bird'],
  ['fish', 'Fish'],
  ['reptile', 'Reptile'],
  ['small_mammal', 'Small mammal'],
  ['amphibian', 'Amphibian'],
  ['other_exotic', 'Other exotic'],
] as const;

const highlights = [
  ['Pet profiles', 'Keep each companion’s species, breed, and notes together in your owner account.', 'paw', 'Available today'],
  ['Owner workspace', 'Manage your personal profile and saved addresses in one place.', 'user', 'Available today'],
  ['Care ecosystem', 'Service discovery and community spaces are being developed for future connection.', 'community', 'In development'],
] as const;

export default function OwnerLandingPage() {
  return (
    <main className="public-site">
      <header className="public-nav">
        <Link className="public-brand" href="/" aria-label="PETISTA home">
          <span className="brand-symbol"><Icon name="paw" /></span>
          PETISTA
        </Link>
        <nav className="public-nav-links" aria-label="Main">
          <a href="#about">Our approach</a>
          <a href="#care">What’s here</a>
          <a href="#petmatch">PetMatch</a>
        </nav>
        <div className="public-nav-actions">
          <Link className="petista-button petista-button-secondary" href="/login">Sign in</Link>
          <Link className="petista-button petista-button-primary" href="/register">Get started</Link>
        </div>
      </header>

      <section className="public-hero" id="about">
        <div>
          <p className="eyebrow hero-eyebrow"><span aria-hidden="true" />CARE, BEAUTIFULLY CONNECTED</p>
          <h1>A more thoughtful home for every pet.</h1>
          <p className="public-hero-copy">
            Keep each companion’s profile close and your owner details in one calm space. Start with the essentials today; connected care experiences will appear as they’re ready.
          </p>
          <div className="public-hero-actions">
            <Link className="petista-button petista-button-primary" href="/register">Create your account <Icon name="arrow" /></Link>
            <Link className="petista-button petista-button-secondary" href="/login">I already have an account</Link>
          </div>
          <p className="hero-assurance"><Icon name="shield" /> Your account. Your pets. One secure owner workspace.</p>
        </div>
        <div className="public-art" role="img" aria-label="Illustrations of a dog and cat surrounding the PETISTA paw mark">
          <span className="public-art-sun" aria-hidden="true" />
          <div className="public-art-pet public-art-dog" aria-hidden="true">
            <PetIllustration species="dog" />
          </div>
          <div className="public-art-pet public-art-cat" aria-hidden="true">
            <PetIllustration species="cat" />
          </div>
          <div className="public-art-core"><Icon name="paw" /></div>
          <span className="public-art-tag public-art-tag-top">Every companion belongs</span>
          <span className="public-art-tag public-art-tag-bottom">One considered place to begin</span>
        </div>
      </section>

      <section className="public-section" id="care">
        <div className="public-section-heading">
          <p className="eyebrow">A considered foundation</p>
          <h2>The essentials, thoughtfully connected.</h2>
          <p>Start with the parts of PETISTA that are ready to use. Each future service will be clearly introduced when its supporting systems are available.</p>
        </div>
        <div className="public-feature-grid">
          {highlights.map(([title, description, icon, availability], index) => (
            <article className={`public-feature public-feature-${index + 1}`} key={title}>
              <span className="public-feature-status">{availability}</span>
              <span className="public-feature-icon"><Icon name={icon} /></span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="public-section petmatch-promo" id="petmatch">
        <div className="petmatch-promo-copy">
          <p className="eyebrow">PETISTA PETMATCH</p>
          <h2>Not sure which pet is right for you?</h2>
          <p>Answer a few simple questions and discover which companions could fit your lifestyle. The quiz is free to start and does not require an account.</p>
          <div className="petmatch-promo-actions">
            <Link className="petista-button petista-button-primary" href="/petmatch">Start your quiz <Icon name="arrow" /></Link>
            <Link className="text-button" href="/petmatch#responsible-ownership">Learn about responsible pet ownership</Link>
          </div>
          <p className="petmatch-duration"><Icon name="check" /> Eight short steps · No account required; answers are not saved</p>
        </div>
        <div className="petmatch-illustration" role="group" aria-label="Illustrations of different pet categories">
          {petmatchSpecies.map(([species, label]) => (
            <PetIllustration key={species} species={species} label={label} />
          ))}
        </div>
      </section>

      <section className="public-section public-section-tinted" id="how-it-works">
        <div className="public-section-heading">
          <p className="eyebrow">Your next steps</p>
          <h2>Begin with the details that matter.</h2>
          <p>A few simple steps make a useful starting point for the care you give every day.</p>
        </div>
        <div className="how-it-works-grid">
          <article><span>01</span><h3>Make your space</h3><p>Create your secure owner account and add the details you want to keep close.</p></article>
          <article><span>02</span><h3>Meet your pets</h3><p>Build a profile for each companion, with their species, breed, and notes.</p></article>
          <article><span>03</span><h3>Keep it growing</h3><p>Return to one workspace as more connected pet-care services become available.</p></article>
        </div>
      </section>

      <section className="public-section public-care-note">
        <div className="public-care-note-copy">
          <p className="eyebrow">Built for thoughtful care</p>
          <h2>Useful information, without pretending to know more than it does.</h2>
          <p>PETISTA currently supports secure owner accounts, personal profiles, saved addresses, and pet profiles. Medical records, bookings, provider listings, community, and AI services need their own verified connections before they can become part of your account.</p>
        </div>
        <div className="public-care-note-mark" aria-hidden="true"><Icon name="shield" /></div>
      </section>

      <section className="public-section" id="accessibility">
        <div className="public-section-heading">
          <p className="eyebrow">Designed with care</p>
          <h2>Calm, clear, and responsive.</h2>
          <p>The owner workspace adapts across screen sizes, supports keyboard focus, and respects reduced-motion preferences. Clear empty and error states help distinguish connected features from those still being built.</p>
        </div>
        <div className="public-cta">
          <div><p className="eyebrow">YOUR PETISTA SPACE</p><h2>Make a little room for the details you love.</h2></div>
          <Link className="petista-button petista-button-primary" href="/register">Get started <Icon name="arrow" /></Link>
        </div>
      </section>

      <footer className="public-footer">
        <Link className="public-brand" href="/"><span className="brand-symbol"><Icon name="paw" /></span>PETISTA</Link>
        <span>Thoughtful care starts with knowing them.</span>
        <Link href="/register">Create an account <span aria-hidden="true">→</span></Link>
      </footer>
    </main>
  );
}
