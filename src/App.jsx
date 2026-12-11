import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import BookingForm from './components/BookingForm.jsx';

function CheckIcon() {
  return <svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12l4 4L19 6"/></svg>;
}

const highlights = [
  { number: '01', title: 'Made for gathering', description: 'A warm place to bring together family, friends and great food.' },
  { number: '02', title: 'A taste of the Mediterranean', description: 'Classic flavors, seasonal ingredients, and a little extra lemon.' },
  { number: '03', title: 'Easy to plan ahead', description: 'A straightforward way to explore the reservation journey.' },
];

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <Header />
      <main id="main">
        <section id="home" className="hero" aria-labelledby="hero-heading">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow eyebrow-yellow">WELCOME TO LITTLE LEMON</p>
              <h1 id="hero-heading">A little lemon.<br /><em>A lot of love.</em></h1>
              <p className="hero-description">Good food. Good company. Unforgettable moments inspired by the Mediterranean.</p>
              <a href="#book" className="button button-yellow">Book a table <span aria-hidden="true">↗</span></a>
              <p className="hero-caption"><span className="caption-dot" aria-hidden="true" /> Made to share, made with care.</p>
            </div>
            <div className="hero-art" aria-label="Illustration of a Mediterranean sharing plate" role="img">
              <div className="hero-art-orbit" aria-hidden="true" />
              <img src="/mediterranean-plate.svg" alt="" />
              <span className="floating-label" aria-hidden="true">fresh is our<br /><strong>favorite.</strong></span>
            </div>
          </div>
          <div className="hero-wave" aria-hidden="true" />
        </section>

        <section id="about" className="intro-section container" aria-labelledby="about-heading">
          <div>
            <p className="eyebrow">OUR STORY</p>
            <h2 id="about-heading">There's always<br /><em>room at the table.</em></h2>
          </div>
          <p>Little Lemon is a fictional Mediterranean-inspired restaurant with a simple belief: the best meals are shared. This student-built React experience explores how to make booking a table feel effortless.</p>
        </section>

        <section id="experience" className="features-section" aria-labelledby="experience-heading">
          <div className="container">
            <div className="section-heading">
              <div><p className="eyebrow">THE LITTLE THINGS</p><h2 id="experience-heading">Why gather with us?</h2></div>
              <p>Thoughtful details that make the whole experience better.</p>
            </div>
            <div className="feature-grid">
              {highlights.map((item) => <article className="feature-card" key={item.number}>
                <span className="feature-number">{item.number}</span>
                <div className="feature-icon"><CheckIcon /></div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>)}
            </div>
          </div>
        </section>

        <section id="book" className="booking-section" aria-labelledby="booking-heading">
          <div className="container booking-layout">
            <div className="booking-aside">
              <p className="eyebrow eyebrow-yellow">SAVE YOUR SEAT</p>
              <h2 id="booking-heading">Something good<br />is <em>on the way.</em></h2>
              <p>Picture your perfect meal. Choose your preferred date and time, then fill in a few details.</p>
              <div className="booking-aside-detail"><span aria-hidden="true">✳</span> Simple reservation journey</div>
              <div className="booking-aside-detail"><span aria-hidden="true">✳</span> Accessible & mobile-friendly</div>
              <div className="booking-aside-detail"><span aria-hidden="true">✳</span> Clear validation & feedback</div>
              <p className="aside-fineprint">Little Lemon is a fictional brand used for educational purposes. This is a booking-form demonstration only.</p>
            </div>
            <div className="form-card"><BookingForm /></div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
