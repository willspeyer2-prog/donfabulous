import { useState, useMemo, useRef, useEffect } from 'react';

/* ---------- lightweight inline-SVG icons (no external icon package needed) ---------- */
function Icon({ path, size = 16, className = "", color = "currentColor", fill = "none", viewBox = "0 0 24 24", children }) {
  return (
    <svg width={size} height={size} viewBox={viewBox} fill={fill} stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {children || <path d={path} />}
    </svg>
  );
}
const Heart = (p) => <Icon {...p} path="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />;
const MapPin = (p) => (
  <Icon {...p}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></Icon>
);
const Bed = (p) => (
  <Icon {...p}><path d="M2 4v16" /><path d="M2 8h18a2 2 0 0 1 2 2v10" /><path d="M2 17h20" /><path d="M6 8v9" /></Icon>
);
const Bath = (p) => (
  <Icon {...p}><path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-2.6 1L4 6" /><path d="M4 6v12a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4v-3" /><path d="M2 12h20" /></Icon>
);
const Maximize = (p) => (
  <Icon {...p}><path d="M8 3H5a2 2 0 0 0-2 2v3" /><path d="M21 8V5a2 2 0 0 0-2-2h-3" /><path d="M3 16v3a2 2 0 0 0 2 2h3" /><path d="M16 21h3a2 2 0 0 0 2-2v-3" /></Icon>
);
const Search = (p) => (
  <Icon {...p}><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></Icon>
);
const MessageCircle = (p) => (
  <Icon {...p}><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" /></Icon>
);
const X = (p) => (
  <Icon {...p}><path d="M18 6 6 18" /><path d="m6 6 12 12" /></Icon>
);
const Menu = (p) => (
  <Icon {...p}><path d="M4 12h16" /><path d="M4 6h16" /><path d="M4 18h16" /></Icon>
);
const ChevronRight = (p) => <Icon {...p} path="m9 18 6-6-6-6" />;
const ChevronLeft = (p) => <Icon {...p} path="m15 18-6-6 6-6" />;
const Check = (p) => <Icon {...p} path="M20 6 9 17l-5-5" />;
const Phone = (p) => <Icon {...p} path="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.782 1.6l-.468.36a1 1 0 0 0-.288 1.212 12 12 0 0 0 6.37 6.36" />;
const Instagram = (p) => (
  <Icon {...p}><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></Icon>
);
const Facebook = (p) => <Icon {...p} path="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3Z" />;
const Linkedin = (p) => (
  <Icon {...p}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6Z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></Icon>
);
const ArrowRight = (p) => (
  <Icon {...p}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></Icon>
);
const Send = (p) => <Icon {...p} path="M3.7 3.3a1 1 0 0 0-1.4 1.1l2.4 7.1a1 1 0 0 0 .8.7l8.6 1.3a.5.5 0 0 1 0 1L5.5 15.8a1 1 0 0 0-.8.7l-2.4 7a1 1 0 0 0 1.4 1.1l18-8.5a1 1 0 0 0 0-1.8Z" />;
const Calendar = (p) => (
  <Icon {...p}><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4" /><path d="M8 2v4" /><path d="M3 10h18" /></Icon>
);
const Sparkles = (p) => <Icon {...p} path="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2 2M16 16l2 2M6 18l2-2M16 8l2-2" />;



/* ---------------------------------------------------------
   DONFABULOUS HOMES & INVESTMENT LTD — demo site
   Colors are applied via the <GlobalStyles> class sheet below
   (not Tailwind arbitrary values, since there's no JIT compiler here)
--------------------------------------------------------- */

const WHATSAPP = "2348030897019";

const PROPERTIES = [
  { id: 1, title: "Luxury 5 Bedroom Duplex", location: "Maitama, Abuja", price: 450000000, type: "Residential", beds: 5, baths: 6, size: "850 sqm", img: "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=1200&auto=format&fit=crop", tag: "Featured" },
  { id: 2, title: "Modern 4 Bedroom Duplex", location: "Asokoro, Abuja", price: 320000000, type: "Residential", beds: 4, baths: 5, size: "620 sqm", img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1200&auto=format&fit=crop", tag: "New" },
  { id: 3, title: "Premium Apartment", location: "Wuse 2, Abuja", price: 180000000, type: "Apartment", beds: 3, baths: 3, size: "310 sqm", img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1200&auto=format&fit=crop", tag: "Featured" },
  { id: 4, title: "Residential Land", location: "Guzape, Abuja", price: 95000000, type: "Land", beds: null, baths: null, size: "1,200 sqm", img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format&fit=crop", tag: "Investment" },
  { id: 5, title: "Commercial Property", location: "Central Business District, Abuja", price: 1200000000, type: "Commercial", beds: null, baths: null, size: "2,400 sqm", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop", tag: "Prime" },
  { id: 6, title: "Luxury Villa", location: "Jabi, Abuja", price: 550000000, type: "Residential", beds: 6, baths: 7, size: "1,050 sqm", img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=1200&auto=format&fit=crop", tag: "Featured" },
];

const GALLERY_EXTRA = [
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop",
];

const JOURNAL = [
  { title: "5 Things to Consider Before Buying Land in Abuja", cat: "Land & Investment", date: "Aug 2026", img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800&auto=format&fit=crop" },
  { title: "Best Areas to Invest in Abuja Real Estate", cat: "Market Insight", date: "Jul 2026", img: "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=800&auto=format&fit=crop" },
  { title: "How to Choose the Right Property for Your Investment", cat: "Guide", date: "Jul 2026", img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop" },
];

const SERVICES = [
  { t: "Property Sales", d: "Curated listings across Abuja's most sought-after districts." },
  { t: "Property Acquisition", d: "We source and negotiate on your behalf, end to end." },
  { t: "Land Investment", d: "Verified titles and growth-corridor land opportunities." },
  { t: "Property Management", d: "Full-service management for owners and landlords." },
  { t: "Real Estate Consultancy", d: "Independent advice before you commit capital." },
  { t: "Investment Advisory", d: "Portfolio strategy for long-term property investors." },
];

function naira(n) {
  if (n >= 1000000000) return `₦${(n / 1000000000).toFixed(n % 1000000000 === 0 ? 0 : 1)}B`;
  if (n >= 1000000) return `₦${(n / 1000000).toFixed(n % 1000000 === 0 ? 0 : 1)}M`;
  return `₦${n.toLocaleString()}`;
}

function waLink(msg) {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
}

/* ---------- global stylesheet: this is where all the color lives ---------- */

/* ---------- shared UI atoms ---------- */

function GoldButton({ children, onClick, className = "", type = "button", full }) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`df-btn-gold inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm tracking-wide ${full ? "w-full" : ""} ${className}`}
    >
      {children}
    </button>
  );
}

function GhostButton({ children, onClick, className = "", full }) {
  return (
    <button
      onClick={onClick}
      className={`df-btn-ghost inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium tracking-wide ${full ? "w-full" : ""} ${className}`}
    >
      {children}
    </button>
  );
}

function Eyebrow({ children }) {
  return (
    <div className="flex items-center gap-3 mb-3">
      <span className="w-8 h-px df-bg-gold" />
      <span className="text-[11px] tracking-[0.25em] uppercase df-text-gold font-medium">{children}</span>
    </div>
  );
}

function Reveal({ children, className = "" }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && setShown(true),
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`df-reveal ${shown ? "df-shown" : ""} ${className}`}>
      {children}
    </div>
  );
}

/* ---------- Property Card ---------- */

function PropertyCard({ p, onView, favs, toggleFav }) {
  const isFav = favs.includes(p.id);
  return (
    <div className="df-card-hover rounded-2xl overflow-hidden df-bg-card df-border2">
      <div className="relative h-56 overflow-hidden">
        <img src={p.img} alt={p.title} className="df-img-zoom w-full h-full object-cover" />
        <div className="absolute inset-0 df-fade-gradient" />
        <span className="absolute top-3 left-3 text-[10px] tracking-[0.2em] uppercase df-bg-black-50 df-text-gold px-3 py-1.5 rounded-full df-border" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
          {p.tag}
        </span>
        <button
          onClick={() => toggleFav(p.id)}
          aria-label="Save property"
          className="absolute top-3 right-3 w-9 h-9 rounded-full df-bg-black-50 flex items-center justify-center"
          style={{ border: "1px solid rgba(255,255,255,0.1)" }}
        >
          <Heart size={16} color={isFav ? "#C97B4A" : "#ffffff"} fill={isFav ? "#C97B4A" : "none"} />
        </button>
        <div className="absolute bottom-3 left-3 df-serif text-xl df-text-ivory">{naira(p.price)}</div>
      </div>
      <div className="p-5">
        <div className="flex items-center gap-1.5 df-text-muted text-xs mb-1.5">
          <MapPin size={12} />
          {p.location}
        </div>
        <h3 className="df-serif text-lg df-text-ivory leading-snug mb-3">{p.title}</h3>
        <div className="flex items-center gap-4 text-xs df-text-muted mb-4">
          {p.beds && <span className="flex items-center gap-1"><Bed size={13} /> {p.beds}</span>}
          {p.baths && <span className="flex items-center gap-1"><Bath size={13} /> {p.baths}</span>}
          <span className="flex items-center gap-1"><Maximize size={13} /> {p.size}</span>
        </div>
        <button
          onClick={() => onView(p)}
          className="df-btn-ghost w-full flex items-center justify-center gap-1.5 py-2.5 text-sm font-medium"
        >
          View Property <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}

/* ---------- Property Detail ---------- */

function PropertyDetail({ property, onBack, onSchedule, onOpenChat }) {
  const images = [property.img, ...GALLERY_EXTRA];
  const [active, setActive] = useState(0);

  const featureSets = {
    Residential: ["Swimming pool", "Smart home system", "Boys' quarters (BQ)", "24/7 security", "Ample parking", "Modern fitted kitchen", "CCTV surveillance", "Generator / inverter backup"],
    Apartment: ["Serviced facility", "24/7 security", "Elevator access", "Fitted kitchen", "Gym access", "Backup power", "Water treatment plant", "Visitor parking"],
    Land: ["Certificate of Occupancy", "Fenced perimeter", "Gated estate", "Dry, flat terrain", "Good road network", "Close to amenities", "Survey plan available", "Ready for development"],
    Commercial: ["Central location", "High foot traffic", "24/7 security", "Ample parking", "Backup power", "Fibre-ready", "Elevator access", "Flexible floor plan"],
  };
  const features = featureSets[property.type] || featureSets.Residential;

  return (
    <div className="df-root" style={{ paddingBottom: "7rem" }}>
      <div className="sticky top-0 z-30 df-bg-nav df-border2-b" style={{ backdropFilter: "blur(8px)" }}>
        <button onClick={onBack} className="flex items-center gap-2 px-5 py-4 text-sm df-text-gold">
          <ChevronLeft size={16} /> Back to properties
        </button>
      </div>

      <div className="px-5 pt-4">
        <div className="relative rounded-2xl overflow-hidden h-72 sm:h-96 mb-3">
          <img src={images[active]} alt={property.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 df-fade-gradient-2" />
          <span className="absolute top-4 left-4 text-[10px] tracking-[0.2em] uppercase df-bg-black-50 df-text-gold px-3 py-1.5 rounded-full" style={{ border: "1px solid rgba(255,255,255,0.1)" }}>{property.tag}</span>
        </div>
        <div className="flex gap-2 mb-8 overflow-x-auto">
          {images.map((im, i) => (
            <button key={i} onClick={() => setActive(i)} className="shrink-0 w-20 h-16 rounded-lg overflow-hidden" style={{ border: active === i ? "2px solid #C9A876" : "2px solid transparent", opacity: active === i ? 1 : 0.6 }}>
              <img src={im} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-1.5 df-text-muted text-sm mb-2">
            <MapPin size={14} /> {property.location}
          </div>
          <h1 className="df-serif text-3xl sm:text-4xl mb-3 uppercase tracking-tight">{property.title}</h1>
          <div className="text-2xl df-serif df-text-gold mb-6">{naira(property.price)}</div>

          <div className="flex flex-wrap gap-6 mb-8 py-5 df-border-y">
            {property.beds && <div><div className="text-xs df-text-muted mb-1">Bedrooms</div><div className="df-serif text-lg flex items-center gap-1.5"><Bed size={16} className="df-text-gold" />{property.beds}</div></div>}
            {property.baths && <div><div className="text-xs df-text-muted mb-1">Bathrooms</div><div className="df-serif text-lg flex items-center gap-1.5"><Bath size={16} className="df-text-gold" />{property.baths}</div></div>}
            <div><div className="text-xs df-text-muted mb-1">Size</div><div className="df-serif text-lg flex items-center gap-1.5"><Maximize size={16} className="df-text-gold" />{property.size}</div></div>
            <div><div className="text-xs df-text-muted mb-1">Type</div><div className="df-serif text-lg">{property.type}</div></div>
          </div>

          <div className="mb-8">
            <h2 className="df-serif text-xl mb-3">Description</h2>
            <p className="df-text-muted2 leading-relaxed text-sm">
              This {property.type.toLowerCase()} in {property.location} offers a rare combination of design, security and long-term value.
              Positioned within one of Abuja's most established districts, it is finished to a premium standard and ready for immediate
              occupation or onward investment. DonFabulous Homes has verified the title and inspected the property on behalf of prospective buyers.
            </p>
          </div>

          <div className="mb-8">
            <h2 className="df-serif text-xl mb-4">Features &amp; Amenities</h2>
            <div className="grid grid-cols-2 gap-3">
              {features.map((f) => (
                <div key={f} className="flex items-center gap-2 text-sm df-text-body">
                  <Check size={14} className="df-text-gold shrink-0" /> {f}
                </div>
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h2 className="df-serif text-xl mb-3">Location</h2>
            <div className="rounded-xl overflow-hidden df-border2 h-40 df-bg-card flex items-center justify-center df-text-muted text-sm gap-2">
              <MapPin size={16} className="df-text-gold" /> {property.location} — map preview
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <a href={waLink(`Hello, I'm interested in the ${property.title} in ${property.location} listed at ${naira(property.price)}.`)} target="_blank" rel="noreferrer">
              <GoldButton full><MessageCircle size={16} /> Enquire on WhatsApp</GoldButton>
            </a>
            <GhostButton full onClick={() => onSchedule(property)}><Calendar size={16} /> Schedule a Visit</GhostButton>
            <GhostButton full onClick={onOpenChat}><Sparkles size={16} /> Talk to AI Agent</GhostButton>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- AI Chat Panel ---------- */

const QUICK_REPLIES = ["Find me a house", "Show me land", "I'm looking for an investment", "I want something in Abuja", "Talk to an agent"];

function aiReply(userText, stage) {
  const t = userText.toLowerCase();
  if (t.includes("agent") || stage === "handoff") {
    return { text: "Great — I'm connecting you with a DonFabulous agent now. You can also reach us directly on WhatsApp for a faster response.", stage: "handoff", showWa: true };
  }
  if (t.includes("land")) {
    return { text: "We have verified residential land in Guzape, Karsana and Lifecamp, from ₦45M. Are you buying for personal development or investment resale?", stage: "land" };
  }
  if (t.includes("invest")) {
    return { text: "For investment, most clients focus on Guzape, Katampe and the CBD, where appreciation has been strongest. What budget range are you working with?", stage: "invest" };
  }
  if (t.includes("abuja")) {
    return { text: "Abuja is our primary market. Are you looking for a house, land, or a commercial property?", stage: "abuja" };
  }
  if (t.includes("bedroom") || t.includes("house") || t.includes("duplex") || t.includes("apartment")) {
    return { text: "Absolutely, I can help with that. Which areas are you considering — Maitama, Asokoro, Wuse 2 or Jabi?", stage: "house_area" };
  }
  if (t.includes("maitama") || t.includes("asokoro") || t.includes("wuse") || t.includes("jabi") || t.includes("guzape")) {
    return { text: `We currently have premium properties around ${userText.trim()}. Would you like to see options within a specific budget?`, stage: "budget" };
  }
  if (/\d/.test(t) || t.includes("million") || t.includes("budget") || t.includes("₦")) {
    return { text: "Noted. Based on that budget I can shortlist a few matching properties, or connect you directly with an agent who can send full details. Which would you prefer?", stage: "shortlist" };
  }
  return { text: "Got it. Could you tell me a little more — are you looking to buy, rent, or invest?", stage: "clarify" };
}

function ChatPanel({ open, onClose }) {
  const [messages, setMessages] = useState([
    { from: "ai", text: "Hello 👋 I'm the DonFabulous property assistant. I can help you find a home, land or investment property. What are you looking for?" },
  ]);
  const [input, setInput] = useState("");
  const [stage, setStage] = useState(null);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  function send(text) {
    if (!text.trim()) return;
    setMessages((m) => [...m, { from: "user", text }]);
    setInput("");
    setTimeout(() => {
      const r = aiReply(text, stage);
      setStage(r.stage);
      setMessages((m) => [...m, { from: "ai", text: r.text, showWa: r.showWa }]);
    }, 550);
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center sm:justify-end">
      <div className="absolute inset-0 df-bg-black-60" style={{ backdropFilter: "blur(4px)" }} onClick={onClose} />
      <div className="df-anim-slideup relative w-full sm:w-[400px] sm:mr-6 sm:mb-6 h-[85vh] sm:h-[640px] df-bg-card df-border rounded-t-3xl sm:rounded-3xl flex flex-col overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 df-border2-b df-bg-raised">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full df-bg-gold flex items-center justify-center">
              <Sparkles size={18} className="df-text-void" />
            </div>
            <div>
              <div className="df-serif df-text-ivory leading-tight">DonFabulous AI</div>
              <div className="text-[11px] df-text-muted">Your virtual property assistant</div>
            </div>
          </div>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center df-text-muted">
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className="max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed"
                style={
                  m.from === "user"
                    ? { background: "#C9A876", color: "#0B0A08", borderBottomRightRadius: "4px" }
                    : { background: "#1C1916", color: "#E8E1D4", border: "1px solid #241F19", borderBottomLeftRadius: "4px" }
                }
              >
                {m.text}
                {m.showWa && (
                  <a href={waLink("Hello, I'd like to speak with a DonFabulous agent.")} target="_blank" rel="noreferrer" className="mt-2 flex items-center gap-1.5 df-text-gold text-xs font-semibold">
                    <MessageCircle size={13} /> Open WhatsApp
                  </a>
                )}
              </div>
            </div>
          ))}
          <div ref={endRef} />
        </div>

        <div className="px-4 pb-2 flex gap-2 overflow-x-auto">
          {QUICK_REPLIES.map((q) => (
            <button key={q} onClick={() => send(q)} className="df-chip shrink-0 text-xs px-3 py-2">
              {q}
            </button>
          ))}
        </div>

        <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex items-center gap-2 p-4 df-border2-t">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message…"
            className="df-input flex-1 px-4 py-3 text-sm"
          />
          <button type="submit" className="df-bg-gold w-11 h-11 shrink-0 rounded-full flex items-center justify-center df-text-void" style={{ border: "none" }}>
            <Send size={16} />
          </button>
        </form>
        <p className="text-center text-[10px] df-text-soft pb-3">Demo preview of the DonFabulous AI agent — responses are simulated.</p>
      </div>
    </div>
  );
}

/* ---------- Inquiry Form (multi-step) ---------- */

function InquiryModal({ open, onClose }) {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({ name: "", email: "", phone: "", goal: "", budget: "", location: "", propertyType: "", notes: "" });
  const [done, setDone] = useState(false);

  if (!open) return null;

  function set(field, val) { setData((d) => ({ ...d, [field]: val })); }
  function next() { setStep((s) => Math.min(s + 1, 4)); }
  function back() { setStep((s) => Math.max(s - 1, 1)); }
  function submit() { setDone(true); }
  function closeAll() { setDone(false); setStep(1); setData({ name: "", email: "", phone: "", goal: "", budget: "", location: "", propertyType: "", notes: "" }); onClose(); }

  const goals = ["Buy", "Rent", "Land", "Commercial", "Investment"];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-6">
      <div className="absolute inset-0 df-bg-black-70" style={{ backdropFilter: "blur(4px)" }} onClick={closeAll} />
      <div className="relative w-full sm:max-w-lg h-full sm:h-auto sm:max-h-[90vh] df-bg-card sm:rounded-3xl df-border overflow-y-auto">
        {!done ? (
          <div className="p-6 sm:p-8">
            <div className="flex items-center justify-between mb-6">
              <span className="text-[11px] tracking-[0.2em] uppercase df-text-gold">Step {step} of 4</span>
              <button onClick={closeAll} className="df-text-muted"><X size={20} /></button>
            </div>
            <div className="flex gap-1.5 mb-8">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="h-1 flex-1 rounded-full" style={{ background: n <= step ? "#C9A876" : "#2B2620" }} />
              ))}
            </div>

            {step === 1 && (
              <div>
                <h3 className="df-serif text-2xl df-text-ivory mb-6">Tell us about yourself</h3>
                <div className="space-y-4">
                  <input value={data.name} onChange={(e) => set("name", e.target.value)} placeholder="Full name" className="df-input w-full px-4 py-3.5 text-sm" />
                  <input value={data.email} onChange={(e) => set("email", e.target.value)} placeholder="Email address" className="df-input w-full px-4 py-3.5 text-sm" />
                  <input value={data.phone} onChange={(e) => set("phone", e.target.value)} placeholder="Phone number" className="df-input w-full px-4 py-3.5 text-sm" />
                </div>
              </div>
            )}

            {step === 2 && (
              <div>
                <h3 className="df-serif text-2xl df-text-ivory mb-6">What are you looking for?</h3>
                <div className="grid grid-cols-2 gap-3">
                  {goals.map((g) => (
                    <button
                      key={g}
                      onClick={() => set("goal", g)}
                      className="py-3.5 rounded-xl text-sm font-medium"
                      style={data.goal === g ? { border: "1px solid #C9A876", background: "rgba(201,168,118,0.10)", color: "#C9A876" } : { border: "1px solid #2B2620", color: "#D8D0C4" }}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <h3 className="df-serif text-2xl df-text-ivory mb-6">Tell us more</h3>
                <div className="space-y-4">
                  <select value={data.budget} onChange={(e) => set("budget", e.target.value)} className="df-input w-full px-4 py-3.5 text-sm">
                    <option value="">Select budget range</option>
                    <option>Under ₦100M</option>
                    <option>₦100M – ₦300M</option>
                    <option>₦300M – ₦600M</option>
                    <option>₦600M+</option>
                  </select>
                  <input value={data.location} onChange={(e) => set("location", e.target.value)} placeholder="Preferred location" className="df-input w-full px-4 py-3.5 text-sm" />
                  <select value={data.propertyType} onChange={(e) => set("propertyType", e.target.value)} className="df-input w-full px-4 py-3.5 text-sm">
                    <option value="">Property type</option>
                    <option>Residential</option>
                    <option>Apartment</option>
                    <option>Land</option>
                    <option>Commercial</option>
                  </select>
                </div>
              </div>
            )}

            {step === 4 && (
              <div>
                <h3 className="df-serif text-2xl df-text-ivory mb-6">Anything else?</h3>
                <textarea value={data.notes} onChange={(e) => set("notes", e.target.value)} rows={5} placeholder="Additional notes (optional)" className="df-input w-full px-4 py-3.5 text-sm" style={{ resize: "none" }} />
              </div>
            )}

            <div className="flex gap-3 mt-8">
              {step > 1 && <GhostButton onClick={back} className="flex-1">Back</GhostButton>}
              {step < 4 ? (
                <GoldButton onClick={next} className="flex-1">Continue <ArrowRight size={15} /></GoldButton>
              ) : (
                <GoldButton onClick={submit} className="flex-1">Submit Inquiry</GoldButton>
              )}
            </div>
          </div>
        ) : (
          <div className="p-10 text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-full df-bg-gold-15 flex items-center justify-center mb-6" style={{ border: "1px solid rgba(201,168,118,0.4)" }}>
              <Check size={26} className="df-text-gold" />
            </div>
            <h3 className="df-serif text-2xl df-text-ivory mb-2">Thank you, {data.name || "there"}.</h3>
            <p className="df-text-muted2 text-sm mb-8 max-w-xs">Your property enquiry has been received. A DonFabulous agent will contact you shortly.</p>
            <div className="flex flex-col gap-3 w-full">
              <GoldButton full onClick={closeAll}>Continue Browsing</GoldButton>
              <a href={waLink("Hello, I just submitted a property enquiry on your website.")} target="_blank" rel="noreferrer" className="w-full">
                <GhostButton full><MessageCircle size={16} /> Chat with an Agent</GhostButton>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- Schedule Visit Modal ---------- */

function ScheduleModal({ open, property, onClose }) {
  const [form, setForm] = useState({ date: "", time: "", name: "", phone: "" });
  const [done, setDone] = useState(false);
  if (!open) return null;

  function submit(e) { e.preventDefault(); setDone(true); }
  function closeAll() { setDone(false); setForm({ date: "", time: "", name: "", phone: "" }); onClose(); }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
      <div className="absolute inset-0 df-bg-black-70" style={{ backdropFilter: "blur(4px)" }} onClick={closeAll} />
      <div className="relative w-full max-w-md df-bg-card rounded-3xl df-border p-7">
        <button onClick={closeAll} className="absolute top-5 right-5 df-text-muted"><X size={20} /></button>
        {!done ? (
          <>
            <h3 className="df-serif text-xl df-text-ivory mb-1">Schedule a Visit</h3>
            <p className="text-xs df-text-muted mb-6">{property?.title} — {property?.location}</p>
            <form onSubmit={submit} className="space-y-4">
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full name" className="df-input w-full px-4 py-3 text-sm" />
              <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Phone number" className="df-input w-full px-4 py-3 text-sm" />
              <div className="grid grid-cols-2 gap-3">
                <input required type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="df-input w-full px-4 py-3 text-sm" />
                <input required type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className="df-input w-full px-4 py-3 text-sm" />
              </div>
              <GoldButton type="submit" full>Schedule Visit</GoldButton>
            </form>
          </>
        ) : (
          <div className="text-center py-4">
            <div className="w-14 h-14 mx-auto rounded-full df-bg-gold-15 flex items-center justify-center mb-5" style={{ border: "1px solid rgba(201,168,118,0.4)" }}>
              <Calendar size={22} className="df-text-gold" />
            </div>
            <h3 className="df-serif text-xl df-text-ivory mb-2">Visit scheduled</h3>
            <p className="text-sm df-text-muted2 mb-6">We'll confirm {form.date} at {form.time} with a DonFabulous agent shortly.</p>
            <GoldButton full onClick={closeAll}>Done</GoldButton>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- Mobile Menu ---------- */

function MobileMenu({ open, onClose, onNav, onInquiry }) {
  if (!open) return null;
  const links = ["Properties", "Services", "Journal", "About", "Contact"];
  return (
    <div className="df-anim-fadein fixed inset-0 z-50 df-bg-void flex flex-col">
      <div className="flex items-center justify-between px-6 py-5 df-border2-b">
        <span className="df-serif text-lg df-text-ivory">Menu</span>
        <button onClick={onClose} className="df-text-ivory"><X size={24} /></button>
      </div>
      <div className="flex-1 flex flex-col justify-center px-8 gap-1">
        {links.map((l) => (
          <button key={l} onClick={() => { onNav(l); onClose(); }} className="text-left py-4 df-serif text-3xl df-text-ivory df-border2-b" style={{ borderColor: "#1C1916" }}>
            {l}
          </button>
        ))}
        <button onClick={() => { onInquiry(); onClose(); }} className="text-left py-4 df-serif text-3xl df-text-gold" style={{ borderBottom: "1px solid #1C1916" }}>
          Inquiry
        </button>
      </div>
      <div className="px-8 pb-10">
        <div className="flex gap-4 mb-6 df-text-muted">
          <Instagram size={20} />
          <Facebook size={20} />
          <Linkedin size={20} />
          <MessageCircle size={20} />
        </div>
        <p className="text-xs df-text-soft">+234 803 089 7019</p>
      </div>
    </div>
  );
}

/* ---------- MAIN APP ---------- */

function App() {
  const [view, setView] = useState("home"); // home | detail
  const [activeProperty, setActiveProperty] = useState(null);
  const [filter, setFilter] = useState("All");
  const [favs, setFavs] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [schedProperty, setSchedProperty] = useState(null);
  const [searchType, setSearchType] = useState("Buy");
  const sectionsRef = useRef({});

  function toggleFav(id) {
    setFavs((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));
  }

  function viewProperty(p) {
    setActiveProperty(p);
    setView("detail");
    window.scrollTo(0, 0);
  }

  function backHome() {
    setView("home");
    window.scrollTo(0, 0);
  }

  function scrollTo(id) {
    if (view !== "home") { setView("home"); setTimeout(() => sectionsRef.current[id]?.scrollIntoView({ behavior: "smooth" }), 50); return; }
    sectionsRef.current[id]?.scrollIntoView({ behavior: "smooth" });
  }

  function openSchedule(p) { setSchedProperty(p); setScheduleOpen(true); }

  const filtered = useMemo(() => {
    if (filter === "All") return PROPERTIES;
    return PROPERTIES.filter((p) => p.type === filter);
  }, [filter]);

  if (view === "detail" && activeProperty) {
    return (
      <>
        <PropertyDetail property={activeProperty} onBack={backHome} onSchedule={openSchedule} onOpenChat={() => setChatOpen(true)} />
        <FloatingChatButton onClick={() => setChatOpen(true)} />
        <ChatPanel open={chatOpen} onClose={() => setChatOpen(false)} />
        <ScheduleModal open={scheduleOpen} property={schedProperty} onClose={() => setScheduleOpen(false)} />
      </>
    );
  }

  return (
    <div className="df-root">
      
      {/* NAV */}
      <nav className="fixed top-0 left-0 right-0 z-40 df-bg-nav df-border2-b" style={{ backdropFilter: "blur(8px)" }}>
        <div className="max-w-6xl mx-auto flex items-center justify-between px-5 sm:px-8 py-4">
          <div className="df-serif text-lg sm:text-xl tracking-wide">
            DON<span className="df-text-gold">FABULOUS</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm df-text-body">
            {["Properties", "Services", "About", "Journal", "Contact"].map((l) => (
              <button key={l} onClick={() => scrollTo(l)} className="hover:df-text-gold" style={{ transition: "color .15s" }}>{l}</button>
            ))}
          </div>
          <div className="hidden md:block">
            <GoldButton onClick={() => setInquiryOpen(true)} className="text-xs" style={{ padding: "0.625rem 1.25rem" }}>Talk to an Agent</GoldButton>
          </div>
          <button onClick={() => setMenuOpen(true)} className="md:hidden df-text-ivory"><Menu size={24} /></button>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-24 px-5 sm:px-8 overflow-hidden">
        <div className="absolute inset-0" style={{ zIndex: -1 }}>
          <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop" className="w-full h-full object-cover" style={{ opacity: 0.4 }} alt="" />
          <div className="absolute inset-0 df-hero-gradient" />
        </div>
        <div className="max-w-3xl mx-auto text-center">
          <div className="text-[11px] tracking-[0.3em] uppercase df-text-gold mb-4">DonFabulous Homes &amp; Investment</div>
          <h1 className="df-serif text-4xl sm:text-6xl leading-[1.1] mb-5">Find a Property Worth<br />Coming Home To.</h1>
          <p className="df-text-muted2 text-sm sm:text-base max-w-xl mx-auto mb-3">Discover exceptional homes, lands and investment opportunities across Abuja and beyond.</p>
          <p className="text-[10px] tracking-[0.25em] uppercase df-text-soft mb-8">Real Estate • Investment • Development</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <GoldButton onClick={() => scrollTo("Properties")}>Explore Properties <ArrowRight size={15} /></GoldButton>
            <a href={waLink("Hello, I'd like to speak with a DonFabulous agent.")} target="_blank" rel="noreferrer">
              <GhostButton full>Talk to an Agent</GhostButton>
            </a>
          </div>
        </div>

        {/* Search bar */}
        <Reveal className="max-w-3xl mx-auto mt-14 sm:mt-16">
          <div className="df-bg-card df-border rounded-2xl p-5 sm:p-6" style={{ backdropFilter: "blur(8px)" }}>
            <div className="text-xs df-text-muted mb-3">What are you looking for?</div>
            <div className="flex flex-wrap gap-2 mb-5">
              {["Buy", "Rent", "Land", "Commercial"].map((t) => (
                <button key={t} onClick={() => setSearchType(t)} className={`df-chip px-4 py-2 text-xs font-medium ${searchType === t ? "df-chip-active" : ""}`}>
                  {t}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
              <select className="df-input px-4 py-3 text-sm">
                <option>Abuja</option><option>Lagos</option><option>Port Harcourt</option>
              </select>
              <select className="df-input px-4 py-3 text-sm">
                <option>Apartment</option><option>Duplex</option><option>Land</option><option>Commercial</option>
              </select>
              <select className="df-input px-4 py-3 text-sm">
                <option>Select budget</option><option>Under ₦100M</option><option>₦100M–₦300M</option><option>₦300M–₦600M</option><option>₦600M+</option>
              </select>
            </div>
            <GoldButton full onClick={() => scrollTo("Properties")}><Search size={15} /> Search Properties</GoldButton>
          </div>
        </Reveal>
      </section>

      {/* FEATURED PROPERTIES */}
      <section ref={(el) => (sectionsRef.current["Properties"] = el)} className="px-5 sm:px-8 py-16 sm:py-24 max-w-6xl mx-auto">
        <Reveal>
          <Eyebrow>Curated Listings</Eyebrow>
          <h2 className="df-serif text-3xl sm:text-4xl mb-8">Featured Properties</h2>
        </Reveal>
        <div className="flex gap-2 mb-8 overflow-x-auto">
          {["All", "Residential", "Commercial", "Land"].map((f) => (
            <button key={f} onClick={() => setFilter(f)} className={`df-chip shrink-0 px-5 py-2.5 text-sm font-medium ${filter === f ? "df-chip-active" : ""}`}>
              {f}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <Reveal key={p.id}>
              <PropertyCard p={p} onView={viewProperty} favs={favs} toggleFav={toggleFav} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section ref={(el) => (sectionsRef.current["About"] = el)} className="px-5 sm:px-8 py-16 sm:py-24 df-bg-panel df-border-y">
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <Eyebrow>About Us</Eyebrow>
            <h2 className="df-serif text-3xl sm:text-4xl mb-6">DonFabulous Homes &amp; Investment Ltd</h2>
            <p className="df-text-muted2 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto mb-12">
              At DonFabulous Homes &amp; Investment Ltd, we connect individuals and investors with exceptional property
              opportunities while making the journey to ownership simple, transparent and rewarding.
            </p>
          </Reveal>
          <Reveal>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {[["100+", "Properties"], ["50+", "Happy Clients"], ["10+", "Locations"], ["5+", "Years of Experience"]].map(([n, l]) => (
                <div key={l}>
                  <div className="df-serif text-3xl sm:text-4xl df-text-gold mb-1">{n}</div>
                  <div className="text-xs df-text-muted tracking-wide">{l}</div>
                </div>
              ))}
            </div>
            <p className="text-[10px] df-text-soft mt-8">Demo figures shown for presentation — to be replaced with verified company statistics.</p>
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section ref={(el) => (sectionsRef.current["Services"] = el)} className="px-5 sm:px-8 py-16 sm:py-24 max-w-6xl mx-auto">
        <Reveal>
          <Eyebrow>What We Offer</Eyebrow>
          <h2 className="df-serif text-3xl sm:text-4xl mb-10">Services</h2>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SERVICES.map((s, i) => (
            <Reveal key={s.t}>
              <div className="df-card-hover p-6 rounded-2xl df-border2 df-bg-card h-full">
                <div className="df-text-gold df-serif text-2xl mb-4">{String(i + 1).padStart(2, "0")}</div>
                <h3 className="df-serif text-lg mb-2">{s.t}</h3>
                <p className="text-sm df-text-muted leading-relaxed">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* JOURNAL */}
      <section ref={(el) => (sectionsRef.current["Journal"] = el)} className="px-5 sm:px-8 py-16 sm:py-24 df-bg-panel df-border-y">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <Eyebrow>Market Insight</Eyebrow>
            <h2 className="df-serif text-3xl sm:text-4xl mb-10">The Journal</h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {JOURNAL.map((j) => (
              <Reveal key={j.title}>
                <div className="group cursor-pointer">
                  <div className="h-48 rounded-2xl overflow-hidden mb-4">
                    <img src={j.img} alt="" className="df-img-zoom w-full h-full object-cover" />
                  </div>
                  <div className="text-[10px] tracking-[0.2em] uppercase df-text-gold mb-2">{j.cat} · {j.date}</div>
                  <h3 className="df-serif text-lg leading-snug">{j.title}</h3>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT / CTA */}
      <section ref={(el) => (sectionsRef.current["Contact"] = el)} className="px-5 sm:px-8 py-16 sm:py-24 max-w-3xl mx-auto text-center">
        <Reveal>
          <Eyebrow>Get In Touch</Eyebrow>
          <h2 className="df-serif text-3xl sm:text-4xl mb-5">Ready to find your property?</h2>
          <p className="df-text-muted2 text-sm mb-8">Speak with a DonFabulous agent today, or send us your requirements and we'll be in touch.</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <GoldButton onClick={() => setInquiryOpen(true)}>Submit an Enquiry</GoldButton>
            <a href={waLink("Hello, I'd like to speak with a DonFabulous agent.")} target="_blank" rel="noreferrer">
              <GhostButton full><MessageCircle size={16} /> Enquire on WhatsApp</GhostButton>
            </a>
          </div>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer className="df-border2-t px-5 sm:px-8 py-14">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-4 gap-10 mb-10">
          <div className="sm:col-span-2">
            <div className="df-serif text-lg mb-3">DON<span className="df-text-gold">FABULOUS</span> HOMES &amp; INVESTMENT LTD</div>
            <p className="text-sm df-text-muted mb-5 max-w-xs">Making your journey to property ownership simple.</p>
            <div className="flex gap-4 df-text-muted">
              <Instagram size={18} />
              <Facebook size={18} />
              <Linkedin size={18} />
              <a href={waLink("Hello DonFabulous!")} target="_blank" rel="noreferrer"><MessageCircle size={18} /></a>
            </div>
          </div>
          <div>
            <div className="text-xs tracking-[0.2em] uppercase df-text-gold mb-4">Quick Links</div>
            <div className="flex flex-col gap-2 text-sm df-text-muted">
              {["Properties", "Services", "About", "Journal"].map((l) => (
                <button key={l} onClick={() => scrollTo(l)} className="text-left">{l}</button>
              ))}
            </div>
          </div>
          <div>
            <div className="text-xs tracking-[0.2em] uppercase df-text-gold mb-4">Contact</div>
            <div className="flex flex-col gap-2 text-sm df-text-muted">
              <span className="flex items-center gap-2"><Phone size={13} /> +234 803 089 7019</span>
              <span>info@donfabuloushomes.com</span>
              <span>Abuja, Nigeria</span>
            </div>
          </div>
        </div>
        <div className="max-w-6xl mx-auto df-border2-t pt-6 flex flex-col sm:flex-row gap-4 justify-between items-center">
          <p className="text-xs df-text-soft">© 2026 DonFabulous Homes &amp; Investment Ltd. All rights reserved.</p>
          <div className="flex gap-2 w-full sm:w-auto">
            <input placeholder="Your email" className="df-input flex-1 sm:w-52 px-4 py-2 text-xs" style={{ borderRadius: "999px" }} />
            <button className="df-btn-gold px-4 py-2 text-xs shrink-0">Subscribe</button>
          </div>
        </div>
      </footer>

      <FloatingChatButton onClick={() => setChatOpen(true)} />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} onNav={scrollTo} onInquiry={() => setInquiryOpen(true)} />
      <ChatPanel open={chatOpen} onClose={() => setChatOpen(false)} />
      <InquiryModal open={inquiryOpen} onClose={() => setInquiryOpen(false)} />
      <ScheduleModal open={scheduleOpen} property={schedProperty} onClose={() => setScheduleOpen(false)} />
    </div>
  );
}

function FloatingChatButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="df-btn-gold fixed bottom-5 right-5 z-40 flex items-center gap-2 pl-4 pr-5 py-3.5 text-sm"
      style={{ boxShadow: "0 20px 40px rgba(0,0,0,0.5)" }}
    >
      <Sparkles size={16} /> Talk with DonFabulous AI
    </button>
  );
}

export default App;
