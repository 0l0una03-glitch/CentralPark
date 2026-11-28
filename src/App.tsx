import { useEffect, useRef, useState, type FormEvent } from "react";

type TourId = "walking" | "bike" | "private";

type Tour = {
  id: TourId;
  category: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  detailImage: string;
  duration: string;
  price: string;
  number: string;
};

const tours: Tour[] = [
  {
    id: "walking",
    category: "ON FOOT",
    title: "Central Park Walking Tour",
    description:
      "Take the slower path through the park. Discover its landscapes, stories and familiar New York scenes with a local guide.",
    image:
      "https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Sunlight falling through a leafy park path",
    detailImage:
      "https://images.unsplash.com/photo-1518391846015-55a9cc003b25?auto=format&fit=crop&w=1200&q=85",
    duration: "Confirm with guide",
    price: "Price on request",
    number: "01",
  },
  {
    id: "bike",
    category: "ON TWO WHEELS",
    title: "Central Park Bike Tour",
    description:
      "See more of the park in an easy-going ride, with time to take in the scenery and hear the stories behind it.",
    image:
      "https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Bicycle ready for a ride in the city",
    detailImage:
      "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=1200&q=85",
    duration: "Confirm with guide",
    price: "Price on request",
    number: "02",
  },
  {
    id: "private",
    category: "MADE FOR YOU",
    title: "Private Guided Tours",
    description:
      "Make the park your own. Share what you love, ask questions and plan a more personal visit with your guide.",
    image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "A peaceful wooded trail in a city park",
    detailImage:
      "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1200&q=85",
    duration: "Confirm with guide",
    price: "Price on request",
    number: "03",
  },
];

const faqs = [
  {
    question: "Are dates shown as confirmed availability?",
    answer:
      "No. This independent concept collects a preferred date only. It does not check a live calendar or reserve a tour. The operator must confirm availability directly.",
  },
  {
    question: "Where do tours meet, and what should I bring?",
    answer:
      "Meeting points, route details, equipment and any tour-specific recommendations should be confirmed with the operator when arranging your visit.",
  },
  {
    question: "How long is a tour and how much does it cost?",
    answer:
      "Duration and price depend on the tour details. They are intentionally listed as “Confirm with guide” and “Price on request” here rather than guessing.",
  },
  {
    question: "Can I request a private or customized experience?",
    answer:
      "You can use the prototype inquiry to describe your interests. Any customization would need to be discussed and confirmed directly with the tour operator.",
  },
];

const photoGallery = [
  {
    src: "https://images.unsplash.com/photo-1518391846015-55a9cc003b25?auto=format&fit=crop&w=1000&q=85",
    alt: "Central Park reservoir and city skyline",
    className: "gallery-photo gallery-photo-tall",
  },
  {
    src: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=800&q=85",
    alt: "A green woodland path",
    className: "gallery-photo gallery-photo-small",
  },
  {
    src: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=800&q=85",
    alt: "Warm evening light through trees",
    className: "gallery-photo gallery-photo-small",
  },
];

function ArrowIcon({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 20 20"
      fill="none"
    >
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.5" />
      ) : (
        <path d="M3 10h13m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
      )}
    </svg>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingStep, setBookingStep] = useState(1);
  const [selectedTour, setSelectedTour] = useState<TourId | "">("");
  const [preferredDate, setPreferredDate] = useState("");
  const [guestCount, setGuestCount] = useState("2");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [requestNote, setRequestNote] = useState("");
  const [bookingError, setBookingError] = useState("");
  const [bookingComplete, setBookingComplete] = useState(false);
  const [contactSent, setContactSent] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const bookingDialogRef = useRef<HTMLElement>(null);

  const chosenTour = tours.find((tour) => tour.id === selectedTour);
  const minDate = new Date().toLocaleDateString("en-CA");

  useEffect(() => {
    if (!bookingOpen) return;

    const previousFocus = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    const dialog = bookingDialogRef.current;
    const firstFocusable = dialog?.querySelector<HTMLElement>("button, input, select, textarea, a[href]");
    firstFocusable?.focus();

    function keepFocusInside(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeBooking();
        return;
      }
      if (event.key !== "Tab" || !dialog) return;

      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>("button, input, select, textarea, a[href]"))
        .filter((element) => !element.hasAttribute("disabled"));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }

    document.addEventListener("keydown", keepFocusInside);
    return () => {
      document.removeEventListener("keydown", keepFocusInside);
      previousFocus?.focus();
    };
  }, [bookingOpen]);

  function openBooking(tourId?: TourId) {
    setSelectedTour(tourId ?? "");
    setPreferredDate("");
    setGuestCount("2");
    setName("");
    setEmail("");
    setRequestNote("");
    setBookingError("");
    setBookingStep(1);
    setBookingComplete(false);
    setBookingOpen(true);
    setMenuOpen(false);
  }

  function closeBooking() {
    setBookingOpen(false);
    setBookingComplete(false);
  }

  function advanceBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBookingError("");

    if (bookingStep === 1 && !selectedTour) {
      setBookingError("Choose a tour to continue.");
      return;
    }
    if (bookingStep === 2 && !preferredDate) {
      setBookingError("Choose a preferred date to continue.");
      return;
    }
    if (bookingStep === 3 && !guestCount) {
      setBookingError("Choose the number of guests to continue.");
      return;
    }
    if (bookingStep === 4 && (!name.trim() || !email.trim())) {
      setBookingError("Add your name and email address to continue.");
      return;
    }
    if (bookingStep < 5) {
      setBookingStep((step) => step + 1);
      return;
    }
    setBookingComplete(true);
  }

  function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setContactSent(true);
  }

  return (
    <>
      <div className="concept-notice">
        <span className="notice-dot" />
        INDEPENDENT WEBSITE CONCEPT <span className="notice-divider">·</span> NOT
        AFFILIATED WITH THE TOUR OPERATOR
      </div>

      <header className="site-header">
        <a className="brand" href="#home" aria-label="Central Park Boutique Tours home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 38 38" fill="none">
              <path d="M19 3 35 12v14L19 35 3 26V12L19 3Z" stroke="currentColor" />
              <path d="M19 9v20M9 15l20 8M29 15 9 23" stroke="currentColor" />
              <circle cx="19" cy="19" r="3" fill="currentColor" />
            </svg>
          </span>
          <span className="brand-copy">
            <span className="brand-name">CENTRAL PARK</span>
            <span className="brand-subtitle">BOUTIQUE TOURS</span>
          </span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <nav className={menuOpen ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
          <a href="#experiences" onClick={() => setMenuOpen(false)}>The experiences</a>
          <a href="#story" onClick={() => setMenuOpen(false)}>Our approach</a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          <button className="nav-cta" type="button" onClick={() => openBooking()}>
            Request a tour <ArrowIcon diagonal />
          </button>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-image" />
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="eyebrow hero-eyebrow"><span /> NEW YORK, A LITTLE MORE PERSONAL</p>
            <h1>Discover Central Park<br />Like Never Before.</h1>
            <p className="hero-description">
              A different side of the city, revealed by the people who know this
              remarkable park best.
            </p>
            <div className="hero-actions">
              <a className="button button-light" href="#experiences">
                Explore our tours <ArrowIcon />
              </a>
              <button className="button button-outline-light" type="button" onClick={() => openBooking()}>
                Book your experience
              </button>
            </div>
          </div>
          <div className="hero-caption">
            <span>40°46' N — 73°58' W</span>
            <span>MANHATTAN, NEW YORK</span>
          </div>
          <a className="scroll-cue" href="#intro" aria-label="Scroll to discover">
            <span />
          </a>
        </section>

        <section className="intro-section section-wrap" id="intro">
          <div className="intro-kicker">
            <span className="section-index">01 / THE PARK</span>
            <span className="fine-line" />
          </div>
          <div className="intro-copy">
            <p className="eyebrow">A CITY WITHIN A CITY</p>
            <h2>Find your own New York<br /><em>in the heart of it all.</em></h2>
            <p className="body-copy">
              From winding paths to open lawns, Central Park has a thousand
              stories to tell. Explore it at your own pace with a local guide
              who brings the details, history and hidden corners into focus.
            </p>
            <a className="text-link" href="#story">A more considered way to explore <ArrowIcon /></a>
          </div>
          <div className="intro-side-note">
            <span className="side-note-number">843</span>
            <span className="side-note-copy">ACRES OF STORIES<br />TO WANDER INTO</span>
            <span className="gold-rule" />
          </div>
        </section>

        <section className="experiences-section" id="experiences">
          <div className="section-wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow">THREE WAYS TO WANDER</p>
                <h2>Choose your <em>kind of day.</em></h2>
              </div>
              <p className="heading-note">
                Thoughtful experiences, led by local guides.
                <br />Made for seeing the park differently.
              </p>
            </div>
            <div className="tour-grid">
              {tours.map((tour) => (
                <article className="tour-card" key={tour.id}>
                  <div className="tour-image-wrap">
                    <img className="tour-image" src={tour.image} alt={tour.imageAlt} loading="lazy" />
                    <span className="tour-number">{tour.number}</span>
                    <span className="tour-image-label">{tour.category}</span>
                  </div>
                  <div className="tour-card-content">
                    <h3>{tour.title}</h3>
                    <p>{tour.description}</p>
                    <div className="tour-facts">
                      <span><span className="fact-label">DURATION</span>{tour.duration}</span>
                      <span><span className="fact-label">PRICING</span>{tour.price}</span>
                    </div>
                    <button className="tour-link" type="button" onClick={() => openBooking(tour.id)}>
                      Request this experience <ArrowIcon />
                    </button>
                  </div>
                </article>
              ))}
            </div>
            <p className="availability-note">
              Tour details and pricing are confirmed by the operator. A request
              here is not a confirmed booking.
            </p>
          </div>
        </section>

        <section className="story-section" id="story">
          <div className="story-visual">
            <img
              src="https://images.unsplash.com/photo-1518391846015-55a9cc003b25?auto=format&fit=crop&w=1400&q=85"
              alt="A view across the park with Manhattan buildings beyond"
              loading="lazy"
            />
            <div className="image-stamp">
              <span>THE CITY</span><span>CAN WAIT</span><span className="stamp-star">✳</span>
            </div>
          </div>
          <div className="story-copy">
            <p className="eyebrow">LOCAL KNOWLEDGE, NATURALLY</p>
            <h2>Not just a walk.<br /><em>A way in.</em></h2>
            <p className="body-copy">
              The best moments often happen between the landmarks. Make room
              for a good story, an unexpected view and the kind of local
              insight that turns a visit into a memory.
            </p>
            <div className="story-points">
              <div><span className="point-mark">01</span><span>Led by local guides</span></div>
              <div><span className="point-mark">02</span><span>Walk, ride or go private</span></div>
              <div><span className="point-mark">03</span><span>At a pace that feels like yours</span></div>
            </div>
            <button className="button button-green" type="button" onClick={() => openBooking()}>
              Find your experience <ArrowIcon />
            </button>
          </div>
        </section>

        <section className="gallery-section section-wrap" aria-labelledby="gallery-title">
          <div className="gallery-heading">
            <div>
              <p className="eyebrow">A FEW REASONS TO LOOK UP</p>
              <h2 id="gallery-title">The park, <em>in passing.</em></h2>
            </div>
            <span className="gallery-location">CENTRAL PARK · NYC</span>
          </div>
          <div className="photo-gallery">
            {photoGallery.map((photo) => (
              <img key={photo.alt} className={photo.className} src={photo.src} alt={photo.alt} loading="lazy" />
            ))}
          </div>
        </section>

        <section className="booking-banner">
          <div className="banner-texture" />
          <div className="banner-inner">
            <p className="eyebrow">YOUR DAY, YOUR DISCOVERY</p>
            <h2>Make a little room<br /><em>for wonder.</em></h2>
            <p>Tell us what you have in mind. We’ll shape the next step around you.</p>
            <button className="button button-light" type="button" onClick={() => openBooking()}>
              Request your experience <ArrowIcon />
            </button>
            <span className="banner-disclaimer">DEMO INQUIRY ONLY · NO BOOKING OR PAYMENT IS MADE</span>
          </div>
        </section>

        <section className="faq-section section-wrap" id="faq">
          <div className="faq-intro">
            <p className="eyebrow">THE USEFUL DETAILS</p>
            <h2>Good to <em>know.</em></h2>
            <p>Have another question? Send a note below, or contact the operator through their official website.</p>
            <a
              className="text-link"
              href="https://www.centralparkboutiquetours.com/"
              target="_blank"
              rel="noreferrer"
            >
              Visit the operator’s website <ArrowIcon diagonal />
            </a>
          </div>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div className={openFaq === index ? "faq-item faq-open" : "faq-item"} key={faq.question}>
                <button
                  type="button"
                  className="faq-question"
                  aria-expanded={openFaq === index}
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                >
                  <span>{faq.question}</span><span className="faq-plus">{openFaq === index ? "−" : "+"}</span>
                </button>
                {openFaq === index && <p className="faq-answer">{faq.answer}</p>}
              </div>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-inner section-wrap">
            <div className="contact-copy">
              <p className="eyebrow">LET’S START WITH A NOTE</p>
              <h2>Something on<br /><em>your mind?</em></h2>
              <p className="body-copy">
                Share a question or a little about the day you have in mind.
                This demo keeps your message in your browser and does not send
                it to the tour operator.
              </p>
              <a
                className="contact-official-link"
                href="https://www.centralparkboutiquetours.com/"
                target="_blank"
                rel="noreferrer"
              >
                For verified contact details, visit the operator’s website <ArrowIcon diagonal />
              </a>
            </div>
            <form className="contact-form" onSubmit={submitContact}>
              {contactSent ? (
                <div className="contact-success" role="status">
                  <span className="success-icon">✓</span>
                  <h3>Note received in this demo.</h3>
                  <p>Your message was not transmitted. Please use the operator’s official website for a real inquiry.</p>
                  <button type="button" className="text-link" onClick={() => setContactSent(false)}>Write another note <ArrowIcon /></button>
                </div>
              ) : (
                <>
                  <label>
                    Your name
                    <input name="name" type="text" autoComplete="name" placeholder="How should we address you?" required maxLength={100} />
                  </label>
                  <label>
                    Email address
                    <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} />
                  </label>
                  <label>
                    Your message
                    <textarea name="message" rows={3} placeholder="What would you like to know?" required maxLength={1000} />
                  </label>
                  <div className="form-footer">
                    <button className="button button-green" type="submit">Send a demo note <ArrowIcon /></button>
                    <span>DEMO ONLY · NOT TRANSMITTED</span>
                  </div>
                </>
              )}
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home" aria-label="Back to top">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 38 38" fill="none">
              <path d="M19 3 35 12v14L19 35 3 26V12L19 3Z" stroke="currentColor" />
              <path d="M19 9v20M9 15l20 8M29 15 9 23" stroke="currentColor" />
              <circle cx="19" cy="19" r="3" fill="currentColor" />
            </svg>
          </span>
          <span className="brand-copy"><span className="brand-name">CENTRAL PARK</span><span className="brand-subtitle">BOUTIQUE TOURS</span></span>
        </a>
        <span className="footer-note">AN INDEPENDENT COMMERCIAL CONCEPT · NOT AN OFFICIAL OR AFFILIATED WEBSITE</span>
        <a className="footer-top" href="#home">BACK TO TOP ↑</a>
      </footer>

      {bookingOpen && (
        <div className="modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) closeBooking();
        }}>
          <section ref={bookingDialogRef} className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-title">
            <button className="modal-close" type="button" onClick={closeBooking} aria-label="Close booking request">×</button>
            {bookingComplete ? (
              <div className="booking-confirmation" role="status">
                <span className="confirmation-mark">✓</span>
                <p className="eyebrow">DEMO REQUEST COMPLETE</p>
                <h2 id="booking-title">Your next step<br /><em>starts here.</em></h2>
                <p>
                  This is only a website prototype. Your request was not sent,
                  your date is not reserved, and no payment was taken.
                </p>
                <div className="summary-card">
                  <span>{chosenTour?.title}</span>
                  <span>{preferredDate} · {guestCount} {Number(guestCount) === 1 ? "guest" : "guests"}</span>
                  <span>{name} · {email}</span>
                  <small>Price and availability: to be confirmed by the operator.</small>
                </div>
                <a className="text-link" href="https://www.centralparkboutiquetours.com/" target="_blank" rel="noreferrer">
                  Continue on the operator’s official website <ArrowIcon diagonal />
                </a>
                <button className="button button-green modal-done" type="button" onClick={closeBooking}>Done</button>
              </div>
            ) : (
              <>
                <div className="modal-topline">
                  <span>EXPERIENCE REQUEST</span>
                  <span>0{bookingStep} / 05</span>
                </div>
                <div className="progress-track"><span style={{ width: `${bookingStep * 20}%` }} /></div>
                <p className="eyebrow modal-eyebrow">A GOOD DAY OUT, IN THE MAKING</p>
                <h2 id="booking-title">
                  {bookingStep === 1 && <>Choose your <em>experience.</em></>}
                  {bookingStep === 2 && <>Pick a preferred <em>date.</em></>}
                  {bookingStep === 3 && <>Who’s joining <em>you?</em></>}
                  {bookingStep === 4 && <>Where can we <em>reach you?</em></>}
                  {bookingStep === 5 && <>Take a look <em>before you go.</em></>}
                </h2>
                <p className="modal-subtitle">
                  {bookingStep === 1 && "Select a tour to start your inquiry."}
                  {bookingStep === 2 && "This is a date preference, not a live availability check."}
                  {bookingStep === 3 && "Choose how many people you’d like to include."}
                  {bookingStep === 4 && "Your details stay in this browser in this prototype."}
                  {bookingStep === 5 && "Review your request. Nothing will be sent or reserved."}
                </p>
                <form onSubmit={advanceBooking}>
                  {bookingStep === 1 && (
                    <div className="tour-options">
                      {tours.map((tour) => (
                        <button
                          key={tour.id}
                          type="button"
                          className={selectedTour === tour.id ? "tour-option selected" : "tour-option"}
                          onClick={() => { setSelectedTour(tour.id); setBookingError(""); }}
                        >
                          <span><strong>{tour.title}</strong><small>{tour.duration} · {tour.price}</small></span>
                          <span className="radio-mark">{selectedTour === tour.id ? "✓" : ""}</span>
                        </button>
                      ))}
                    </div>
                  )}
                  {bookingStep === 2 && (
                    <div className="booking-fields">
                      <label>
                        Preferred date
                        <input type="date" min={minDate} value={preferredDate} onChange={(event) => setPreferredDate(event.target.value)} required />
                      </label>
                      <p className="field-note">The operator must confirm availability, meeting details and final pricing.</p>
                    </div>
                  )}
                  {bookingStep === 3 && (
                    <div className="booking-fields">
                      <label>
                        Number of guests
                        <select value={guestCount} onChange={(event) => setGuestCount(event.target.value)} required>
                          {Array.from({ length: 10 }, (_, index) => index + 1).map((count) => (
                            <option key={count} value={count}>{count} {count === 1 ? "guest" : "guests"}</option>
                          ))}
                        </select>
                      </label>
                      <p className="field-note">Group-size limits, if any, must be confirmed by the operator.</p>
                    </div>
                  )}
                  {bookingStep === 4 && (
                    <div className="booking-fields">
                      <label>Name<input type="text" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} maxLength={100} required /></label>
                      <label>Email address<input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} maxLength={254} required /></label>
                      <label>Anything else to share? <span className="optional">(optional)</span><textarea rows={3} value={requestNote} onChange={(event) => setRequestNote(event.target.value)} maxLength={1000} placeholder="Interests, accessibility questions, or a note for the guide" /></label>
                    </div>
                  )}
                  {bookingStep === 5 && chosenTour && (
                    <div className="summary-card review-card">
                      <div><small>EXPERIENCE</small><span>{chosenTour.title}</span></div>
                      <div><small>PREFERRED DATE</small><span>{preferredDate}</span></div>
                      <div><small>PARTY SIZE</small><span>{guestCount} {Number(guestCount) === 1 ? "guest" : "guests"}</span></div>
                      <div><small>CONTACT</small><span>{name} · {email}</span></div>
                      {requestNote.trim() && <div><small>YOUR NOTE</small><span>{requestNote}</span></div>}
                      <div className="review-disclaimer">Price on request · Date subject to operator confirmation</div>
                    </div>
                  )}
                  {bookingError && <p className="form-error" role="alert">{bookingError}</p>}
                  <div className="modal-actions">
                    {bookingStep > 1 && <button className="back-button" type="button" onClick={() => { setBookingStep((step) => step - 1); setBookingError(""); }}>← Back</button>}
                    <button className="button button-green modal-next" type="submit">
                      {bookingStep === 5 ? "Finish demo request" : "Continue"} <ArrowIcon />
                    </button>
                  </div>
                </form>
                <p className="modal-privacy">DEMO ONLY · NO PAYMENT · NO CONFIRMED RESERVATION</p>
              </>
            )}
          </section>
        </div>
      )}
    </>
  );
}

export default App;
