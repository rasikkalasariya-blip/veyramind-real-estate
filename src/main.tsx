import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Link,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import {
  ArrowRight,
  BedDouble,
  Bath,
  Maximize,
  MapPin,
  Heart,
  Menu,
  X,
  Search,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  Play,
  Phone,
  Mail,
  CalendarDays,
  Check,
  ArrowUp,
  Grid2X2,
  List as ListIcon,
} from "lucide-react";
import { properties, money, frame, type Property } from "./data";
import "./style.css";
import "./redesign.css";
import "./motion.css";
import "./video-scroll.css";
import "./engagement.css";
const useParams = () => ({ id: useLocation().pathname.split("/")[2] });
type InquiryMode = "contact" | "visit" | "callback";
function App() {
  const [menu, setMenu] = useState(false),
    [modal, setModal] = useState<InquiryMode | null>(null),
    [video, setVideo] = useState(false),
    [gallery, setGallery] = useState<{ items: string[]; index: number } | null>(
      null,
    ),
    [favorites, setFavorites] = useState<string[]>(() =>
      JSON.parse(localStorage.getItem("favorites") || "[]"),
    );
  const loc = useLocation();
  useEffect(() => {
    if (loc.hash) {
      requestAnimationFrame(() => document.getElementById(loc.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }));
    } else {
      window.scrollTo(0, 0);
    }
    setMenu(false);
    document.title = loc.pathname.startsWith("/properties/")
      ? "Property details | VeyraMind"
      : loc.pathname === "/properties"
        ? "Explore homes | VeyraMind"
        : "VeyraMind | Find a place to call yours";
  }, [loc.pathname, loc.hash]);
  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);
  useLayoutEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionPreference.matches || !('IntersectionObserver' in window)) return;
    const targets = document.querySelectorAll<HTMLElement>(
      'main .section-heading, main .intro > .eyebrow, main .intro > h2, main .intro > p, main .intro-bottom, main .property-card, main .how-head, main .how-steps, main .how-visual, main .value-card, main .category-card, main .story > *, main .cta > *, main .listing-title, main .filter-sidebar, main .detail-gallery, main .detail-head, main .detail-section, main .inquiry-card',
    );
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    targets.forEach((target) => {
      const siblingIndex = Array.from(target.parentElement?.children || []).indexOf(target);
      const delay = target.matches('.property-card, .value-card, .category-card') ? Math.min(siblingIndex, 3) * 85 : 0;
      target.style.setProperty('--reveal-delay', `${delay}ms`);
      target.classList.add('motion-target');
      observer.observe(target);
    });
    return () => observer.disconnect();
  }, [loc.pathname]);
  useEffect(() => {
    let frameId = 0;
    const updateScroll = () => {
      frameId = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      document.documentElement.style.setProperty('--scroll-progress', String(progress));
      document.documentElement.style.setProperty('--hero-shift', `${Math.min(window.scrollY * 0.16, 105)}px`);
      document.querySelector('.header')?.classList.toggle('is-scrolled', window.scrollY > 20);
      document.querySelector('.scroll-top')?.classList.toggle('is-visible', window.scrollY > 700);
    };
    const onScroll = () => { if (!frameId) frameId = requestAnimationFrame(updateScroll); };
    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [loc.pathname]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setModal(null);
        setVideo(false);
        setGallery(null);
        setMenu(false);
      }
      if (gallery && e.key === "ArrowRight")
        setGallery({
          ...gallery,
          index: (gallery.index + 1) % gallery.items.length,
        });
      if (gallery && e.key === "ArrowLeft")
        setGallery({
          ...gallery,
          index:
            (gallery.index - 1 + gallery.items.length) % gallery.items.length,
        });
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [gallery]);
  const toggleFavorite = (id: string) =>
    setFavorites((v) =>
      v.includes(id) ? v.filter((x) => x !== id) : [...v, id],
    );
  return (
    <>
      <div className="site-shell">
        <div className="scroll-progress" aria-hidden="true" />
        <header className="header">
          <Link className="brand" to="/">
            VeyraMind<span className="brand-dot">.</span>
          </Link>
          <nav className="desktop-nav">
            <Link to="/">Home</Link>
            <Link to="/properties">Explore Properties</Link>
            <Link to="/#how">How It Works</Link>
            <Link to="/#about">About</Link>
          </nav>
          <div className="header-actions">
            <button
              className="button dark small"
              onClick={() => setModal("contact")}
            >
              Talk to an Expert <ArrowRight size={14} />
            </button>
            <button
              className="button light small menu-button"
              onClick={() => setMenu(true)}
              aria-label="Open menu"
            >
              Menu <Menu size={15} />
            </button>
          </div>
        </header>
        <main>
          {loc.pathname === "/properties" ? (
            <Listings
              favorites={favorites}
              toggleFavorite={toggleFavorite}
            />
          ) : loc.pathname.startsWith("/properties/") ? (
            <Detail
              favorites={favorites}
              toggleFavorite={toggleFavorite}
              openInquiry={setModal}
              openGallery={setGallery}
            />
          ) : (
            <Home
              favorites={favorites}
              toggleFavorite={toggleFavorite}
              openInquiry={setModal}
              openVideo={() => setVideo(true)}
            />
          )}
        </main>
        <Footer openInquiry={setModal} />
      </div>
      <button className="scroll-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><ArrowUp size={20}/></button>
      {menu && (
        <div className="overlay" onMouseDown={() => setMenu(false)}>
          <aside className="drawer" onMouseDown={(e) => e.stopPropagation()}>
            <div className="row between">
              <span className="brand">VeyraMind.</span>
              <button
                className="icon-button"
                onClick={() => setMenu(false)}
                aria-label="Close menu"
              >
                <X />
              </button>
            </div>
            <nav>
              <Link to="/" onClick={() => setMenu(false)}>
                Home <ArrowRight />
              </Link>
              <Link to="/properties" onClick={() => setMenu(false)}>
                Explore homes <ArrowRight />
              </Link>
              <Link to="/#how" onClick={() => setMenu(false)}>
                How it works <ArrowRight />
              </Link>
              <Link to="/#about" onClick={() => setMenu(false)}>
                About <ArrowRight />
              </Link>
            </nav>
            <button
              className="button dark"
              onClick={() => {
                setMenu(false);
                setModal("visit");
              }}
            >
              Schedule a visit <ArrowRight size={17} />
            </button>
          </aside>
        </div>
      )}
      {modal && <InquiryModal mode={modal} close={() => setModal(null)} />}
      {video && (
        <div
          className="overlay modal-overlay"
          onMouseDown={() => setVideo(false)}
        >
          <div className="video-modal" onMouseDown={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setVideo(false)}
              aria-label="Close video"
            >
              <X />
            </button>
            <video
              controls
              autoPlay
              playsInline
              src={`${import.meta.env.BASE_URL}31197d30ac50296f66316c7716e1542b.mp4`}
            />
          </div>
        </div>
      )}
      {gallery && (
        <div
          className="overlay modal-overlay"
          onMouseDown={() => setGallery(null)}
        >
          <div
            className="gallery-modal"
            onMouseDown={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setGallery(null)}
              aria-label="Close gallery"
            >
              <X />
            </button>
            <div className="gallery-display">
              <Photo
                key={gallery.items[gallery.index]}
                src={gallery.items[gallery.index]}
                alt="Property gallery"
              />
              <button
                className="gallery-prev"
                onClick={() =>
                  setGallery({
                    ...gallery,
                    index:
                      (gallery.index - 1 + gallery.items.length) %
                      gallery.items.length,
                  })
                }
                aria-label="Previous image"
              >
                <ChevronLeft />
              </button>
              <button
                className="gallery-next"
                onClick={() =>
                  setGallery({
                    ...gallery,
                    index: (gallery.index + 1) % gallery.items.length,
                  })
                }
                aria-label="Next image"
              >
                <ChevronRight />
              </button>
            </div>
            <div className="gallery-count">
              {gallery.index + 1} / {gallery.items.length}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
function Photo({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div
      className={`photo ${className}`}
      role="img"
      aria-label={alt}
      style={{ backgroundImage: `url("${src}")` }}
    />
  );
}
function PropertyCard({
  p,
  favorite,
  toggle,
}: {
  p: Property;
  favorite: boolean;
  toggle: () => void;
}) {
  return (
    <article className="property-card" onPointerMove={(event) => {
      if (event.pointerType !== 'mouse') return;
      const rect = event.currentTarget.getBoundingClientRect();
      event.currentTarget.style.setProperty('--pointer-x', `${event.clientX - rect.left}px`);
      event.currentTarget.style.setProperty('--pointer-y', `${event.clientY - rect.top}px`);
    }} onPointerLeave={(event) => {
      event.currentTarget.style.removeProperty('--pointer-x');
      event.currentTarget.style.removeProperty('--pointer-y');
    }}>
      <Link to={`/properties/${p.id}`} className="property-image">
        <Photo src={p.image} alt={p.title} />
        <span className="status-pill">{p.status}</span>
      </Link>
      <button
        className={`favorite ${favorite ? "is-favorite" : ""}`}
        onClick={toggle}
        aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
      >
        <Heart size={18} fill={favorite ? "currentColor" : "none"} />
      </button>
      <div className="property-info">
        <div className="row between">
          <span className="eyebrow">{p.type}</span>
          <strong>{money(p.price)}</strong>
        </div>
        <h3>
          <Link to={`/properties/${p.id}`}>{p.title}</Link>
        </h3>
        <p className="muted">
          <MapPin size={15} />
          {p.location}
        </p>
        <div className="property-meta">
          <span>
            <BedDouble size={17} />
            {p.bedrooms} Beds
          </span>
          <span>
            <Bath size={17} />
            {p.bathrooms} Baths
          </span>
          <span>
            <Maximize size={17} />
            {p.area.toLocaleString()} sq ft
          </span>
        </div>
        <Link className="text-link" to={`/properties/${p.id}`}>
          View property <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  );
}
function Home({
  favorites,
  toggleFavorite,
  openInquiry,
  openVideo,
}: {
  favorites: string[];
  toggleFavorite: (id: string) => void;
  openInquiry: (m: InquiryMode) => void;
  openVideo: () => void;
}) {
  const nav = useNavigate();
  const heroImage = frame("004");
  const manifestoRef = useRef<HTMLElement>(null);
  const howRef = useRef<HTMLElement>(null);
  const valuesRef = useRef<HTMLElement>(null);
  const [location, setLocation] = useState(""),
    [type, setType] = useState(""),
    [price, setPrice] = useState(""),
    [beds, setBeds] = useState(""),
    [step, setStep] = useState(0);
  const steps = [
    { title: "Search smarter", detail: "Explore homes based on your location, budget, and lifestyle—without endless clutter.", insight: "Save your favorites and compare your shortlist with clarity.", image: frame("004") },
    { title: "Compare with confidence", detail: "Clear property details help you see what matters before you visit.", insight: "Our team can help you understand each option.", image: frame("010") },
    { title: "Visit with ease", detail: "Choose a convenient time to experience your favorite homes in person.", insight: "Private viewings are built around your schedule.", image: frame("017") },
  ];
  useEffect(() => {
    const section = howRef.current;
    const values = valuesRef.current;
    const manifesto = manifestoRef.current;
    if (!section) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      if (window.innerWidth < 900 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (manifesto) {
        const manifestoRect = manifesto.getBoundingClientRect();
        const manifestoSpan = Math.max(manifesto.offsetHeight - window.innerHeight, 1);
        const manifestoProgress = Math.min(1, Math.max(0, -manifestoRect.top / manifestoSpan));
        manifesto.style.setProperty('--ink-progress', String(manifestoProgress));
      }
      const rect = section.getBoundingClientRect();
      const span = Math.max(section.offsetHeight - window.innerHeight, 1);
      const progress = Math.min(1, Math.max(0, -rect.top / span));
      section.style.setProperty('--how-image-shift', `${-progress * 115}px`);
      section.style.setProperty('--how-lime-y', `${Math.max(0, (0.16 - progress) * 180)}px`);
      section.style.setProperty('--how-white-y', `${Math.max(0, (0.52 - progress) * 180)}px`);
      section.style.setProperty('--how-white-opacity', String(Math.min(1, Math.max(0, (progress - .27) * 4))));
      const next = progress < .35 ? 0 : progress < .7 ? 1 : 2;
      if (rect.top < window.innerHeight && rect.bottom > 0) setStep(current => current === next ? current : next);
      if (values) {
        const valuesRect = values.getBoundingClientRect();
        const valuesSpan = Math.max(values.offsetHeight - window.innerHeight, 1);
        const valuesProgress = Math.min(1, Math.max(0, -valuesRect.top / valuesSpan));
        values.style.setProperty('--values-progress', String(valuesProgress));
        const track = values.querySelector<HTMLElement>('.value-grid');
        if (track) {
          const travel = Math.max(0, track.scrollWidth - track.clientWidth);
          values.style.setProperty('--values-x', `${-valuesProgress * travel}px`);
        }
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); if (raf) cancelAnimationFrame(raf); };
  }, []);
  return (
    <>
      <section className="hero" style={{ '--hero-image': `url("${heroImage}")` } as React.CSSProperties} onPointerMove={(event) => {
        if (event.pointerType !== 'mouse') return;
        const rect = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        event.currentTarget.style.setProperty('--hero-pan-x', `${x * -22}px`);
        event.currentTarget.style.setProperty('--hero-pan-y', `${y * -16}px`);
        event.currentTarget.style.setProperty('--hero-light-x', `${(x + .5) * 100}%`);
        event.currentTarget.style.setProperty('--hero-light-y', `${(y + .5) * 100}%`);
        event.currentTarget.style.setProperty('--hero-hover', '1');
      }} onPointerLeave={(event) => {
        event.currentTarget.style.setProperty('--hero-pan-x', '0px');
        event.currentTarget.style.setProperty('--hero-pan-y', '0px');
        event.currentTarget.style.setProperty('--hero-hover', '0');
      }}>
        <Photo
          src={heroImage}
          alt="Sunlit contemporary home"
          className="hero-photo"
        />
        <div className="hero-content">
          <div className="eyebrow">A smarter way home</div>
          <h1>
            Find a home you’ll love.
            <br />Without the stress.
          </h1>
          <p>
            Explore carefully selected homes, compare with confidence, and get
            expert guidance through every step.
          </p>
          <div className="hero-buttons">
            <button className="button dark" onClick={() => nav("/properties")}>
              Explore Properties <ArrowRight size={18} />
            </button>
            <button className="button glass" onClick={() => openInquiry("contact")}>
              Talk to an Expert
            </button>
          </div>
        </div>
        <div className="hero-scroll-cue" aria-hidden="true"><span>Scroll to explore</span><i /></div>
      </section>
      <section className="search-panel" aria-label="Search properties">
        <div className="search-field">
          <label htmlFor="home-location">Where</label>
          <input
            id="home-location"
            placeholder="City or neighborhood"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>
        <div className="search-field">
          <label htmlFor="home-price">Price range</label>
          <select id="home-price" value={price} onChange={(e) => setPrice(e.target.value)}>
            <option value="">Any price</option><option value="1000000">Up to $1M</option><option value="1500000">Up to $1.5M</option><option value="2500000">Up to $2.5M</option>
          </select>
        </div>
        <div className="search-field">
          <label htmlFor="home-beds">Bedrooms</label>
          <select id="home-beds" value={beds} onChange={(e) => setBeds(e.target.value)}>
            <option value="">Any</option><option value="2">2+ Beds</option><option value="3">3+ Beds</option><option value="4">4+ Beds</option>
          </select>
        </div>
        <div className="search-field">
          <label htmlFor="home-type">Property type</label>
          <select
            id="home-type"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="">All properties</option>
            <option>House</option>
            <option>Villa</option>
            <option>Apartment</option>
          </select>
        </div>
        <button
          className="button dark search-submit"
          onClick={() =>
            nav(
              `/properties?${new URLSearchParams({ location, type, price, beds }).toString()}`,
            )
          }
        >
          <Search size={18} /> Search properties
        </button>
      </section>
      <section className="intro section" id="about">
        <div className="eyebrow">Welcome to VeyraMind</div>
        <h2>Homebuying, beautifully simplified.</h2>
        <p>Find your next home with less searching, more clarity, and expert guidance at every step.</p>
        <div className="intro-bottom">
          <div className="intro-circles">
            <Photo src={frame("003")} alt="Inviting home interior" />
            <Photo src={frame("010")} alt="Modern house" />
          </div>
          <p>
            Discover exceptional spaces. Connect with people who know them. Move
            forward with confidence.
          </p>
        </div>
      </section>
      <section className="manifesto" ref={manifestoRef} aria-label="Our approach">
        <div className="manifesto-sticky">
          <span className="eyebrow">A different way to find home</span>
          <p>{'The right place changes everything. Discover it with clarity, confidence, and room to imagine what comes next.'.split(' ').map((word, index) => <span className="ink-word" key={`${index}-${word}`} style={{'--word-index': index} as React.CSSProperties}>{word} </span>)}</p>
          <span className="manifesto-index">01 / DISCOVER</span>
        </div>
      </section>
      <section className="section featured">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Handpicked for you</span>
            <h2>Featured homes</h2>
          </div>
          <Link className="text-link" to="/properties">
            View all properties <ArrowRight size={18} />
          </Link>
        </div>
        <div className="property-grid">
          {properties
            .filter((p) => p.featured)
            .map((p) => (
              <PropertyCard
                key={p.id}
                p={p}
                favorite={favorites.includes(p.id)}
                toggle={() => toggleFavorite(p.id)}
              />
            ))}
        </div>
      </section>
      <section className="how section" id="how" ref={howRef}>
       <div className="how-sticky">
        <div className="how-head">
          <span className="eyebrow lime-text">Simple, clear process</span>
          <h2>How it works?</h2>
          <p>Three thoughtful steps from initial discovery to stepping inside your next home.</p>
        </div>
        <div className="how-steps" role="tablist" aria-label="How it works steps">
          {steps.map((item, i) => <button key={item.title} role="tab" aria-selected={step === i} className={step === i ? "selected" : ""} onClick={() => setStep(i)}><span>0{i+1}</span> {item.title}</button>)}
        </div>
        <div className="how-visual">
          <div className="how-photo-frame"><Photo key={step} src={steps[step].image} alt="Contemporary residence" /></div>
          <div className="floating-card lime">
            <span>Step 0{step+1}</span>
            <h3>{steps[step].title}</h3>
            <p>{steps[step].detail}</p>
            <Link to="/properties">
              Explore listings <ArrowRight size={16} />
            </Link>
          </div>
          <div className="floating-card white">
            <span>Advisor insight</span>
            <h3>Real people, real answers</h3>
            <p>{steps[step].insight}</p>
            <button onClick={() => openInquiry("contact")}>
              Connect with us <ArrowRight size={16} />
            </button>
          </div>
        </div>
       </div>
      </section>
      <section className="section values" ref={valuesRef}>
       <div className="value-sticky">
        <div className="section-heading centered">
          <span className="eyebrow">Why VeyraMind</span>
          <h2>More than a move</h2>
          <p>
            Thoughtful discovery and personal guidance make finding home feel
            effortless.
          </p>
        </div>
        <div className="value-grid">
          <div className="value-slide"><div className="value-card green"><span>01 / 03</span><h3>Find the right fit, faster.</h3><p>Browse a curated selection of homes with clear details and useful filters.</p></div><div className="value-card image-value"><Photo src={frame("010")} alt="Bright contemporary living room"/></div></div>
          <div className="value-slide"><div className="value-card image-value"><Photo src={frame("017")} alt="Architectural home in a meadow"/></div><div className="value-card soft"><span>02 / 03</span><h3>Visit with confidence.</h3><p>Book a tour, ask your questions, and get personal support throughout your search.</p></div></div>
          <div className="value-slide"><div className="value-card image-value"><Photo src={frame("013")} alt="Modern estate"/></div><div className="value-card green"><span>03 / 03</span><h3>Move forward with clarity.</h3><p>Understand every detail and next step before making your move.</p></div></div>
        </div>
        <div className="value-indicator" aria-hidden="true"><span /></div>
       </div>
      </section>
      <section className="section categories">
        <div className="section-heading"><div><span className="eyebrow">Browse by lifestyle</span><h2>Property Categories</h2></div><Link className="text-link" to="/properties">See all listings <ArrowRight size={17}/></Link></div>
        <div className="category-grid">
          {[
            {name:"Modern Homes",type:"House",image:frame("017")},
            {name:"Luxury Villas",type:"Villa",image:frame("013")},
            {name:"City Apartments",type:"Apartment",image:frame("006")},
          ].map(item=><Link className="category-card" key={item.name} to={`/properties?type=${item.type}`}><Photo src={item.image} alt={item.name}/><span>{item.name}<ArrowRight size={18}/></span></Link>)}
        </div>
      </section>
      <section className="section story"><div><span className="eyebrow">The VeyraMind story</span><h2>A clearer path to your next home.</h2><p>See the experience that inspired our way of making home discovery simple and rewarding.</p><button className="button dark" onClick={openVideo}><Play size={16}/> Watch the story</button></div><Photo src={frame("010")} alt="Contemporary architectural home"/></section>
      <section className="section cta">
        <div>
          <span className="eyebrow">Your next chapter</span>
          <h2>The future of homebuying is here.</h2>
        </div>
        <div>
          <p>
            Discover a smarter way to find your next home. Explore standout
            properties and let our team guide your next step.
          </p>
          <button className="button dark" onClick={() => openInquiry("visit")}>
            Schedule a visit <ArrowRight size={18} />
          </button>
        </div>
      </section>
      <section className="end-photo">
        <Photo src={frame("017")} alt="Modern home surrounded by nature" />
      </section>
    </>
  );
}
function Listings({
  favorites,
  toggleFavorite,
}: {
  favorites: string[];
  toggleFavorite: (id: string) => void;
}) {
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState(params.get("location") || ""),
    [type, setType] = useState(params.get("type") || ""),
    [maxPrice, setMaxPrice] = useState(params.get("price") || ""),
    [beds, setBeds] = useState(params.get("beds") || ""),
    [sort, setSort] = useState("featured"),
    [view, setView] = useState<"grid" | "list">("grid"),
    [filtersOpen, setFiltersOpen] = useState(false),
    [count, setCount] = useState(6);
  useEffect(() => {
    setSearch(params.get("location") || "");
    setType(params.get("type") || "");
    setMaxPrice(params.get("price") || "");
    setBeds(params.get("beds") || "");
  }, [params]);
  const filtered = useMemo(() => {
    let rows = properties.filter(
      (p) =>
        (!search ||
          `${p.location} ${p.title}`
            .toLowerCase()
            .includes(search.toLowerCase())) &&
        (!type || p.type === type) &&
        (!maxPrice || p.price <= Number(maxPrice)) &&
        (!beds || p.bedrooms >= Number(beds)),
    );
    if (sort === "price-asc") rows.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") rows.sort((a, b) => b.price - a.price);
    if (sort === "area") rows.sort((a, b) => b.area - a.area);
    return rows;
  }, [search, type, maxPrice, beds, sort]);
  const clear = () => {
    setSearch("");
    setType("");
    setMaxPrice("");
    setBeds("");
    setParams({});
  };
  const filters = (
    <div className="filters">
      <label>
        Location
        <input
          placeholder="Search a city"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </label>
      <label>
        Property type
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="">Any type</option>
          <option>House</option>
          <option>Villa</option>
          <option>Apartment</option>
        </select>
      </label>
      <label>
        Maximum price
        <select value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)}>
          <option value="">Any price</option>
          <option value="750000">$750,000</option>
          <option value="1000000">$1,000,000</option>
          <option value="1500000">$1,500,000</option>
          <option value="2500000">$2,500,000</option>
        </select>
      </label>
      <label>
        Bedrooms
        <select value={beds} onChange={(e) => setBeds(e.target.value)}>
          <option value="">Any</option>
          <option value="2">2+</option>
          <option value="3">3+</option>
          <option value="4">4+</option>
        </select>
      </label>
      <button className="text-link" onClick={clear}>
        Clear all filters <X size={15} />
      </button>
    </div>
  );
  return (
    <div className="listing-page page-content">
      <Link className="back-link" to="/"><ChevronLeft size={17}/> Back to Home</Link>
      <div className="listing-title">
        <div>
          <h1>Explore Properties</h1>
          <p>Filter curated residences by location, type, price, and bedrooms.</p>
        </div>
      </div>
      <div className="listing-layout">
        <aside className="filter-sidebar">
          {filters}
        </aside>
        <div className="results">
          <div className="active-filters" aria-label="Active filters">
            <div className="filter-chips">
              {search && <button onClick={() => setSearch("")}>Search: {search} <X size={13}/></button>}
              {type && <button onClick={() => setType("")}>{type} <X size={13}/></button>}
              {maxPrice && <button onClick={() => setMaxPrice("")}>Max {money(Number(maxPrice))} <X size={13}/></button>}
              {beds && <button onClick={() => setBeds("")}>{beds}+ Beds <X size={13}/></button>}
            </div>
          </div>
          <div className="result-tools">
            <span>
              {filtered.length}{" "}
              {filtered.length === 1 ? "property" : "properties"} found
            </span>
            <div className="row">
              <button
                className="filter-mobile button light"
                onClick={() => setFiltersOpen(true)}
              >
                <SlidersHorizontal size={16} /> Filters
              </button>
              <label className="sort-label">
                Sort by{" "}
                <select value={sort} onChange={(e) => setSort(e.target.value)}>
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: low to high</option>
                  <option value="price-desc">Price: high to low</option>
                  <option value="area">Largest area</option>
                </select>
              </label>
              <div className="view-controls">
                <button
                  aria-label="Grid view"
                  className={view === "grid" ? "active" : ""}
                  onClick={() => setView("grid")}
                >
                  <Grid2X2 size={17} />
                </button>
                <button
                  aria-label="List view"
                  className={view === "list" ? "active" : ""}
                  onClick={() => setView("list")}
                >
                  <ListIcon size={18} />
                </button>
              </div>
            </div>
          </div>
          {filtered.length ? (
            <>
              <div
                className={`property-grid ${view === "list" ? "list-view" : ""}`}
              >
                {filtered.slice(0, count).map((p) => (
                  <PropertyCard
                    key={p.id}
                    p={p}
                    favorite={favorites.includes(p.id)}
                    toggle={() => toggleFavorite(p.id)}
                  />
                ))}
              </div>
              {filtered.length > count && (
                <button
                  className="button light load-more"
                  onClick={() => setCount((v) => v + 6)}
                >
                  Load more homes <ArrowRight size={16} />
                </button>
              )}
            </>
          ) : (
            <div className="empty-state">
              <Search size={30} />
              <h3>No homes match these filters</h3>
              <p>Try adjusting your location, price range, or bedroom count to see more available residences.</p>
              <button className="button dark" onClick={clear}>
                Clear filters
              </button>
            </div>
          )}
        </div>
      </div>
      {filtersOpen && (
        <div className="overlay" onMouseDown={() => setFiltersOpen(false)}>
          <aside className="drawer" onMouseDown={(e) => e.stopPropagation()}>
            <div className="row between">
              <h3>Filter homes</h3>
              <button
                className="icon-button"
                onClick={() => setFiltersOpen(false)}
                aria-label="Close filters"
              >
                <X />
              </button>
            </div>
            {filters}
            <button
              className="button dark"
              onClick={() => setFiltersOpen(false)}
            >
              Show {filtered.length} homes
            </button>
          </aside>
        </div>
      )}
    </div>
  );
}
function Detail({
  favorites,
  toggleFavorite,
  openInquiry,
  openGallery,
}: {
  favorites: string[];
  toggleFavorite: (id: string) => void;
  openInquiry: (m: InquiryMode) => void;
  openGallery: (x: { items: string[]; index: number }) => void;
}) {
  const { id } = useParams();
  const p = properties.find((x) => x.id === id);
  const [active, setActive] = useState(0);
  useEffect(() => setActive(0), [id]);
  if (!p)
    return (
      <div className="empty-state page-content">
        <h1>Property not found</h1>
        <Link className="button dark" to="/properties">
          Explore homes
        </Link>
      </div>
    );
  const similar = properties.filter((x) => x.id !== id).slice(0, 3);
  return (
    <div className="detail-page page-content">
      <Link className="back-link" to="/properties"><ChevronLeft size={17}/> Back to Properties</Link>
      <div className="detail-head">
        <div>
          <span className="eyebrow">
            {p.status} · {p.type}
          </span>
          <h1>{p.title}</h1>
          <p className="muted">
            <MapPin size={17} />
            {p.location}
          </p>
        </div>
        <div className="detail-price">
          {money(p.price)}
          <span>Listed price</span>
        </div>
      </div>
      <div className="detail-gallery">
        <button
          className="main-gallery"
          onClick={() => openGallery({ items: p.gallery, index: active })}
          aria-label="Open full-screen gallery"
        >
          <Photo key={p.gallery[active]} src={p.gallery[active]} alt={p.title} />
          <span className="gallery-open">
            View gallery <ArrowRight size={16} />
          </span>
        </button>
        <div className="thumbnails">
          {p.gallery.map((img, i) => (
            <button
              key={img + i}
              className={i === active ? "selected" : ""}
              onClick={() => setActive(i)}
              aria-label={`View image ${i + 1}`}
            >
              <Photo src={img} alt={`${p.title} view ${i + 1}`} />
            </button>
          ))}
        </div>
      </div>
      <div className="detail-layout">
        <div>
          <section className="detail-section">
          <h2>Property overview</h2>
            <div className="spec-grid">
              <div>
                <BedDouble />
                <span>Bedrooms</span>
                <strong>{p.bedrooms}</strong>
              </div>
              <div>
                <Bath />
                <span>Bathrooms</span>
                <strong>{p.bathrooms}</strong>
              </div>
              <div>
                <Maximize />
                <span>Living area</span>
                <strong>{p.area.toLocaleString()} sq ft</strong>
              </div>
              <div>
                <Maximize />
                <span>Carpet area</span>
                <strong>{p.carpetArea.toLocaleString()} sq ft</strong>
              </div>
            </div>
          </section>
          <section className="detail-section">
            <h2>About this home</h2>
            <p className="detail-description">{p.description}</p>
          </section>
          <section className="detail-section">
            <h2>Key highlights</h2>
            <div className="amenities">
              {p.amenities.map((a) => (
                <span key={a}>
                  <Check size={17} />
                  {a}
                </span>
              ))}
            </div>
          </section>
          <section className="detail-section">
            <h2>Location</h2>
            <p className="muted">
              <MapPin size={17} />
              {p.location}
            </p>
            <a
              className="map-link"
              href={`https://www.openstreetmap.org/?mlat=${p.latitude}&mlon=${p.longitude}#map=13/${p.latitude}/${p.longitude}`}
              target="_blank"
              rel="noreferrer"
            >
              View neighborhood map <ArrowRight size={17} />
            </a>
          </section>
        </div>
        <aside className="inquiry-card">
          <h3>Interested in {p.title}?</h3>
          <p>Schedule a private tour or speak with a dedicated VeyraMind advisor.</p>
          <button className="button dark" onClick={() => openInquiry("visit")}>
            <CalendarDays size={17} /> Schedule a visit
          </button>
          <button
            className="button light"
            onClick={() => openInquiry("callback")}
          >
            <Phone size={17} /> Request a callback
          </button>
          <div className="agent-row">
            <div className="agent-avatar">VM</div>
            <div>
              <strong>{p.agent.name}</strong>
              <span>Property advisor</span>
            </div>
          </div>
          <div className="contact-links">
            <a href={`tel:${p.agent.phone}`}>
              <Phone size={16} /> Call
            </a>
            <a href={`mailto:${p.agent.email}`}>
              <Mail size={16} /> Email
            </a>
          </div>
          <button
            className="favorite-line"
            onClick={() => toggleFavorite(p.id)}
          >
            <Heart
              size={17}
              fill={favorites.includes(p.id) ? "currentColor" : "none"}
            />
            {favorites.includes(p.id) ? "Saved to favorites" : "Save property"}
          </button>
        </aside>
      </div>
      <section className="section similar">
        <div className="section-heading">
          <h2>More homes to explore</h2>
          <Link className="text-link" to="/properties">
            View all <ArrowRight size={17} />
          </Link>
        </div>
        <div className="property-grid">
          {similar.map((x) => (
            <PropertyCard
              key={x.id}
              p={x}
              favorite={favorites.includes(x.id)}
              toggle={() => toggleFavorite(x.id)}
            />
          ))}
        </div>
      </section>
      <div className="mobile-cta">
        <span>{money(p.price)}</span>
        <button className="button dark" onClick={() => openInquiry("visit")}>
          Schedule a visit
        </button>
      </div>
    </div>
  );
}
function InquiryModal({
  mode,
  close,
}: {
  mode: InquiryMode;
  close: () => void;
}) {
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [error, setError] = useState("");
  const title =
    mode === "visit"
      ? "Schedule a private visit"
      : mode === "callback"
        ? "Request a callback"
        : "Talk to our team";
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const phone = String(data.get("phone") || "").replace(/\D/g, "");
    if (phone.length < 10) {
      setError("Please enter a valid mobile number.");
      return;
    }
    if (mode === "visit" && !data.get("date")) {
      setError("Please choose a visit date.");
      return;
    }
    setError("");
    setStatus("sending");
    try {
      await new Promise((r) => setTimeout(r, 600));
      const payload = {
        mode,
        name: data.get("name"),
        phone: data.get("phone"),
        email: data.get("email"),
        property: data.get("property"),
        date: data.get("date"),
        time: data.get("time"),
        message: data.get("message"),
        createdAt: new Date().toISOString(),
      };
      const requests = JSON.parse(
        localStorage.getItem("veyramind-inquiries") || "[]",
      );
      localStorage.setItem(
        "veyramind-inquiries",
        JSON.stringify([...requests, payload]),
      );
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }
  return (
    <div className="overlay modal-overlay" onMouseDown={close}>
      <div
        className="form-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="inquiry-title"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <button className="modal-close" onClick={close} aria-label="Close form">
          <X />
        </button>
        {status === "success" ? (
          <div className="success">
            <div className="success-icon">
              <Check />
            </div>
            <h2>Request saved</h2>
            <p>
              Your details have been saved on this device. Our live inquiry
              service is coming soon; please call or email us for an immediate
              response.
            </p>
            <div className="contact-links">
              <a href="tel:+18005550188">
                <Phone size={17} /> Call us
              </a>
              <a href="mailto:hello@veyramind.com">
                <Mail size={17} /> Email us
              </a>
            </div>
            <button className="button dark" onClick={close}>
              Done
            </button>
          </div>
        ) : (
          <>
            <span className="eyebrow">We're here to help</span>
            <h2 id="inquiry-title">{title}</h2>
            <p>Tell us a little about what you're looking for.</p>
            <form onSubmit={submit}>
              <div className="form-grid">
                <label>
                  Full name
                  <input
                    name="name"
                    required
                    autoFocus
                    placeholder="Your name"
                  />
                </label>
                <label>
                  Mobile number
                  <input
                    name="phone"
                    type="tel"
                    required
                    placeholder="Your mobile number"
                  />
                </label>
                <label>
                  Email
                  <input
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                  />
                </label>
                <label>
                  Preferred property
                  <select name="property">
                    <option value="">Select a property</option>
                    {properties.map((p) => (
                      <option key={p.id}>{p.title}</option>
                    ))}
                  </select>
                </label>
                {mode === "visit" && (
                  <>
                    <label>
                      Preferred date
                      <input
                        name="date"
                        type="date"
                        min={new Date().toISOString().slice(0, 10)}
                        required
                      />
                    </label>
                    <label>
                      Preferred time
                      <select name="time" required>
                        <option value="">Choose a time</option>
                        <option>Morning (9 am – 12 pm)</option>
                        <option>Afternoon (12 pm – 4 pm)</option>
                        <option>Evening (4 pm – 7 pm)</option>
                      </select>
                    </label>
                  </>
                )}
              </div>
              <label>
                Message
                <textarea
                  name="message"
                  rows={3}
                  placeholder="Anything else we should know?"
                />
              </label>
              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}
              {status === "error" && (
                <p className="form-error" role="alert">
                  We couldn't save your request. Please try again.
                </p>
              )}
              <button
                className="button dark form-submit"
                disabled={status === "sending"}
              >
                {status === "sending" ? "Saving..." : "Send request"}{" "}
                <ArrowRight size={17} />
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
function Footer({ openInquiry }: { openInquiry: (m: InquiryMode) => void }) {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <Link className="brand" to="/">
            VeyraMind<span className="brand-dot">.</span>
          </Link>
          <p>Exceptional spaces. Thoughtful guidance. A simpler way home.</p>
        </div>
        <div>
          <span className="footer-label">Explore</span>
          <Link to="/properties">All homes</Link>
          <Link to="/properties?type=House">Houses</Link>
          <Link to="/properties?type=Villa">Villas</Link>
          <Link to="/properties?type=Apartment">Apartments</Link>
        </div>
        <div>
          <span className="footer-label">Connect</span>
          <button onClick={() => openInquiry("visit")}>Schedule a visit</button>
          <button onClick={() => openInquiry("callback")}>
            Request a callback
          </button>
          <a href="mailto:hello@veyramind.com">hello@veyramind.com</a>
          <a href="tel:+18005550188">+1 (800) 555-0188</a>
        </div>
      </div>
      <div className="footer-visual">
        VeyraMind
        <span className="footer-round">
          <ArrowUp size={32} />
        </span>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} VeyraMind</span>
        <span>Find a place to call yours.</span>
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
createRoot(document.getElementById("root")!).render(
  <BrowserRouter basename={import.meta.env.BASE_URL}>
    <App />
  </BrowserRouter>,
);
