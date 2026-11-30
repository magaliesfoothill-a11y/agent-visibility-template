import { useState } from "react";
import "./App.css";

type Photo = {
  src: string;
  alt: string;
  title: string;
  category: string;
};

const photos: Photo[] = [
  {
    src: "/images/bedroom-main.jpg",
    alt: "Comfortable bedroom with a neatly made bed and warm bedside lighting",
    title: "A restful bedroom",
    category: "Bedrooms",
  },
  {
    src: "/images/bedroom-detail.jpg",
    alt: "Bedroom dressing table with a mirror and leafy plants",
    title: "Thoughtful details",
    category: "Bedrooms",
  },
  {
    src: "/images/lounge-main.jpg",
    alt: "Warm, inviting lounge with sofas, armchairs and a glass coffee table",
    title: "Settle into the lounge",
    category: "Lounge",
  },
  {
    src: "/images/mountain-view.jpg",
    alt: "Green foothills and rocky Magaliesberg slopes framed by trees",
    title: "The Magaliesberg foothills",
    category: "The setting",
  },
  {
    src: "/images/lounge-seating.jpg",
    alt: "Relaxed lounge seating beside a bright window",
    title: "Room to unwind",
    category: "Lounge",
  },
  {
    src: "/images/kitchen.jpg",
    alt: "Bright kitchen with white cupboards, dark counters and appliances",
    title: "The kitchen",
    category: "Kitchen",
  },
  {
    src: "/images/dining.jpg",
    alt: "A welcoming dining table set for breakfast in a brick-walled nook",
    title: "Share a meal",
    category: "Dining",
  },
  {
    src: "/images/bathroom.jpg",
    alt: "Clean, light bathroom with a pedestal basin and fresh towels",
    title: "The bathroom",
    category: "Bathroom",
  },
  {
    src: "/images/patio.jpg",
    alt: "Private covered patio with wicker chairs and a brick surround",
    title: "A quiet patio moment",
    category: "Patio",
  },
];

const highlights = [
  { number: "01", title: "Two bedrooms", text: "A comfortable place to settle in and recharge." },
  { number: "02", title: "Easy-going living", text: "A welcoming lounge, kitchen and dining nook." },
  { number: "03", title: "A little fresh air", text: "Enjoy the patio and the peaceful foothill setting." },
];

function PhotoImage({ photo, className = "" }: { photo: Photo; className?: string }) {
  const [unavailable, setUnavailable] = useState(false);

  return (
    <div className={`photo-frame ${className}`}>
      {!unavailable ? (
        <img src={photo.src} alt={photo.alt} loading="lazy" onError={() => setUnavailable(true)} />
      ) : (
        <div className="photo-placeholder" role="img" aria-label={`${photo.title} photo will be added`}>
          <span className="placeholder-mark" aria-hidden="true">M</span>
          <span>{photo.title}</span>
          <small>Photo coming soon</small>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [activeFilter, setActiveFilter] = useState("All spaces");
  const filters = ["All spaces", "Bedrooms", "Lounge", "Kitchen", "Dining", "Bathroom", "Patio", "The setting"];
  const visiblePhotos = activeFilter === "All spaces"
    ? photos
    : photos.filter((photo) => photo.category === activeFilter);

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Magalies Foothill Stay home">
          <span className="brand-logo">
            <img src="/images/magalies-foothill-stay-logo.jpg" alt="" onError={(event) => { event.currentTarget.style.display = "none"; }} />
            <span aria-hidden="true">M</span>
          </span>
          <span className="brand-name">Magalies <small>Foothill Stay</small></span>
        </a>
        <nav aria-label="Main navigation">
          <a href="#stay">The stay</a>
          <a href="#gallery">Gallery</a>
          <a className="nav-cta" href="#enquire">Plan a visit <span aria-hidden="true">↗</span></a>
        </nav>
      </header>

      <main id="home">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow"><span /> A slower kind of getaway</p>
            <h1 id="hero-title">Find your place<br />in the <em>foothills.</em></h1>
            <p className="hero-intro">A welcoming stay surrounded by the quiet beauty of the Magaliesberg. Make yourself at home, take a breath, and enjoy a change of pace.</p>
            <a className="button button-dark" href="#stay">Explore the stay <span aria-hidden="true">↓</span></a>
            <div className="hero-note"><span className="note-line" /> Magalies Foothill Stay</div>
          </div>
          <div className="hero-visual">
            <PhotoImage photo={photos[3]} className="hero-photo" />
            <div className="hero-caption"><span>01 / THE SETTING</span><span>Magaliesberg foothills</span></div>
            <div className="hero-stamp" aria-hidden="true"><span>REST</span><span>·</span><span>RESET</span><span>·</span><span>RECONNECT</span></div>
          </div>
          <a href="#stay" className="scroll-cue"><span className="scroll-dot" /> Scroll to discover</a>
        </section>

        <section className="intro-section" id="stay">
          <div className="section-label"><span>01</span> A stay to settle into</div>
          <div className="intro-content">
            <h2>Comfort, calm<br />and a <em>little room</em><br />to breathe.</h2>
            <div className="intro-text">
              <p>Magalies Foothill Stay is a relaxed home base for time away. Unwind in the lounge, prepare a meal in the kitchen, or step onto the patio and enjoy the stillness of the surrounding landscape.</p>
              <p>With two bedrooms and welcoming shared spaces, it’s a lovely setting for a restful getaway in the foothills.</p>
              <a className="text-link" href="#gallery">Take a look around <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <div className="highlights">
            {highlights.map((item) => (
              <article className="highlight" key={item.number}>
                <span className="highlight-number">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="gallery-section" id="gallery">
          <div className="gallery-heading">
            <div>
              <div className="section-label"><span>02</span> A closer look</div>
              <h2>Make yourself <em>at home.</em></h2>
            </div>
            <p>Explore the spaces and small comforts that make up your stay.</p>
          </div>
          <div className="filter-row" role="group" aria-label="Filter photos by space">
            {filters.map((filter) => (
              <button key={filter} className={activeFilter === filter ? "filter active" : "filter"} onClick={() => setActiveFilter(filter)} aria-pressed={activeFilter === filter}>
                {filter}
              </button>
            ))}
          </div>
          <div className="gallery-grid">
            {visiblePhotos.map((photo, index) => (
              <article className={`gallery-card gallery-card-${index % 5}`} key={photo.src}>
                <PhotoImage photo={photo} />
                <div className="gallery-card-caption"><span>{photo.category}</span><h3>{photo.title}</h3></div>
              </article>
            ))}
          </div>
        </section>

        <section className="closing-section" id="enquire">
          <div className="closing-art" aria-hidden="true"><span>MAGALIES</span><span>FOOTHILL STAY</span><i /></div>
          <div className="closing-copy">
            <div className="section-label"><span>03</span> Your time away begins here</div>
            <h2>Ready for a<br /><em>change of pace?</em></h2>
            <p>For availability and booking enquiries, get in touch with your host. We look forward to welcoming you.</p>
            <span className="button button-light">Make time for a getaway <span aria-hidden="true">✳</span></span>
            <small className="contact-note">Add your preferred booking contact details here.</small>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-brand" href="#home">Magalies <span>Foothill Stay</span></a>
        <p>A little breathing room in the foothills.</p>
        <a href="#home" className="back-top">Back to top ↑</a>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Magalies Foothill Stay</span><span>Rest well. Wander often.</span></div>
      </footer>
    </div>
  );
}
