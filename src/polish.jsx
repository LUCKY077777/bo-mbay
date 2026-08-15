import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import 'plyr/dist/plyr.css';
import {
  ArrowUpRight,
  Camera,
  Check,
  ChevronDown,
  ChevronRight,
  Clock3,
  HelpCircle,
  Home,
  MapPin,
  MessageCircle,
  Phone,
  Play,
  ShoppingBag,
  Star,
  Truck,
  Wheat,
  X
} from 'lucide-react';

function PlyrVideo({ url, poster, className = '', autoplay = true }) {
  const videoRef = useRef(null);
  const playerRef = useRef(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      const { default: Plyr } = await import('plyr');
      if (!alive || !videoRef.current || playerRef.current) return;
      playerRef.current = new Plyr(videoRef.current, {
        controls: ['play', 'progress', 'current-time', 'mute', 'volume', 'fullscreen'],
        ratio: '16:9',
        muted: true,
        autoplay,
        loop: { active: true },
        tooltips: { controls: true, seek: true }
      });
    })();
    return () => {
      alive = false;
      if (playerRef.current) {
        playerRef.current.destroy();
        playerRef.current = null;
      }
    };
  }, [autoplay]);

  return (
    <video
      ref={videoRef}
      className={`plyr-video ${className}`.trim()}
      src={url}
      poster={poster}
      playsInline
      muted
      autoPlay={autoplay}
      loop
      preload="metadata"
    />
  );
}

export const productCatalog = [
  {
    slug: 'chakki-atta',
    title: { en: 'Chakki Atta', hi: 'चक्की आटा' },
    text: {
      en: 'Soft, fluffy rotis with wheat ground fresh for daily meals.',
      hi: 'रोज़ के खाने के लिए ताज़ा पिसा गेहूं — नरम, फूली रोटियाँ।'
    },
    tag: { en: 'Daily essential', hi: 'रोज़ाना ज़रूरी' },
    priceFrom: 45,
    minOrder: '3 kg',
    variant: 'wheat',
    emoji: '🌾'
  },
  {
    slug: 'multigrain',
    title: { en: 'Multigrain Atta', hi: 'मल्टीग्रेन आटा' },
    text: {
      en: 'A balanced blend for families who want richer nutrition.',
      hi: 'पोषण से भरपूर मिश्रण — पूरे परिवार के लिए।'
    },
    tag: { en: 'High fibre', hi: 'उच्च फाइबर' },
    priceFrom: 55,
    minOrder: '3 kg',
    variant: 'multigrain',
    emoji: '🥣'
  },
  {
    slug: 'nachni',
    title: { en: 'Nachni Flour', hi: 'नाचनी / रागी आटा' },
    text: {
      en: 'Stone-ground ragi for bhakri, dosa, laddoo and breakfast bowls.',
      hi: 'भाकरी, डोसा और नाश्ते के लिए पत्थर चक्की पर पिसी नाचनी।'
    },
    tag: { en: 'Mineral rich', hi: 'मिनरल से भरपूर' },
    priceFrom: 60,
    minOrder: '2 kg',
    variant: 'ragi',
    emoji: '🪵'
  },
  {
    slug: 'jowar',
    title: { en: 'Jowar Flour', hi: 'ज्वार का आटा' },
    text: {
      en: 'Freshly milled jowar for bhakri and lighter meals.',
      hi: 'भाकरी और हल्के भोजन के लिए ताज़ा पिसा ज्वार।'
    },
    tag: { en: 'Gluten light', hi: 'ग्लूटन-लाइट' },
    priceFrom: 50,
    minOrder: '2 kg',
    variant: 'jowar',
    emoji: '🌱'
  },
  {
    slug: 'besan',
    title: { en: 'Besan', hi: 'बेसन' },
    text: {
      en: 'Clean gram flour with a nutty aroma for snacks and sweets.',
      hi: 'नाश्ते और मिठाइयों के लिए साफ, खुशबूदार बेसन।'
    },
    tag: { en: 'Small batch', hi: 'छोटा बैच' },
    priceFrom: 70,
    minOrder: '1 kg',
    variant: 'besan',
    emoji: '🧆'
  },
  {
    slug: 'custom',
    title: { en: 'Custom Blend', hi: 'कस्टम मिश्रण' },
    text: {
      en: 'Bring your preferred grain mix and get it ground your way.',
      hi: 'अपना अनाज मिलाएँ — जैसा चाहें वैसा पिसवाएँ।'
    },
    tag: { en: 'Made to order', hi: 'ऑर्डर पर' },
    priceFrom: null,
    minOrder: '3 kg',
    variant: 'custom',
    emoji: '✨'
  }
];

export function t(obj, lang) {
  if (!obj) return '';
  if (typeof obj === 'string') return obj;
  return obj[lang] || obj.en;
}

export function useStoreStatus() {
  const [status, setStatus] = useState(() => computeStoreStatus());

  useEffect(() => {
    const id = window.setInterval(() => setStatus(computeStoreStatus()), 60000);
    return () => window.clearInterval(id);
  }, []);

  return status;
}

function computeStoreStatus() {
  const now = new Date();
  const day = now.getDay();
  const mins = now.getHours() * 60 + now.getMinutes();

  if (day === 0) {
    return { open: false, en: 'Closed today', hi: 'आज बंद' };
  }

  const saturday = day === 6;
  const openAt = saturday ? 10 * 60 : 9 * 60;
  const closeAt = saturday ? 18 * 60 : 19 * 60;
  const open = mins >= openAt && mins < closeAt;

  return {
    open,
    en: open ? 'Open now' : 'Closed now',
    hi: open ? 'अभी खुला है' : 'अभी बंद है'
  };
}

export function LangToggle({ lang, setLang }) {
  const toggle = () => {
    const next = lang === 'en' ? 'hi' : 'en';
    setLang(next);
    localStorage.setItem('lang', next);
  };

  return (
    <button type="button" className="lang-toggle" onClick={toggle} aria-label="Toggle Hindi English">
      {lang === 'en' ? 'हिं' : 'EN'}
    </button>
  );
}

export function SectionDivider({ variant = 'grain' }) {
  return (
    <div className={`section-divider section-divider--${variant}`} aria-hidden="true">
      <span className="divider-chakki-ring"><Wheat size={14} /></span>
    </div>
  );
}

export function FreshnessBadge({ lang }) {
  const batch = useMemoBatch();
  return (
    <div className="freshness-badge" aria-label="Fresh daily grinding">
      <span className="freshness-dot" />
      <span>{lang === 'hi' ? 'आज ताज़ा पिसा' : 'Ground fresh today'}</span>
      <span className="freshness-batch">{lang === 'hi' ? `बैच ${batch}` : `Batch #${batch}`}</span>
    </div>
  );
}

function useMemoBatch() {
  return useState(() => {
    const d = new Date();
    return String(d.getDate()).padStart(2, '0') + String((d.getMonth() + 1)).padStart(2, '0');
  })[0];
}

export function SocialProofStrip({ lang }) {
  const items = lang === 'hi'
    ? [
        { icon: <Star size={16} />, text: '500+ परिवार Mumbai में' },
        { icon: <MessageCircle size={16} />, text: 'WhatsApp पर 4.9★' },
        { icon: <Truck size={16} />, text: 'Same-day grinding' }
      ]
    : [
        { icon: <Star size={16} />, text: '500+ families in Mumbai' },
        { icon: <MessageCircle size={16} />, text: '4.9★ WhatsApp orders' },
        { icon: <Truck size={16} />, text: 'Same-day grinding' }
      ];

  return (
    <div className="social-proof-strip" aria-label="Social proof">
      {items.map((item) => (
        <span key={item.text}>{item.icon} {item.text}</span>
      ))}
    </div>
  );
}

export function OrderSteps({ lang }) {
  const steps = lang === 'hi'
    ? [
        { n: '01', title: 'आटा चुनें', desc: 'गेहूं, रागी या कस्टम' },
        { n: '02', title: 'WhatsApp ऑर्डर', desc: '2 मिनट में' },
        { n: '03', title: 'ताज़ा डिलीवरी', desc: 'घर तक Mumbai में' }
      ]
    : [
        { n: '01', title: 'Choose flour', desc: 'Wheat, ragi or custom' },
        { n: '02', title: 'WhatsApp order', desc: 'Done in 2 minutes' },
        { n: '03', title: 'Fresh delivery', desc: 'To your Mumbai home' }
      ];

  return (
    <div className="order-steps" aria-label="How to order">
      {steps.map((step) => (
        <div className="order-step" key={step.n}>
          <span className="order-step-num">{step.n}</span>
          <div>
            <strong>{step.title}</strong>
            <small>{step.desc}</small>
          </div>
        </div>
      ))}
    </div>
  );
}

export function AnimatedValue({ value, className = '' }) {
  const ref = useRef(null);
  const prev = useRef(value);

  useEffect(() => {
    if (prev.current !== value && ref.current) {
      ref.current.classList.remove('value-pop');
      void ref.current.offsetWidth;
      ref.current.classList.add('value-pop');
      prev.current = value;
    }
  }, [value]);

  return (
    <strong ref={ref} className={`animated-value ${className}`.trim()}>{value}</strong>
  );
}

export function StickyMobileBar({ phone, whatsapp, lang }) {
  return (
    <div className="sticky-mobile-bar" aria-label="Quick order actions">
      <a className="sticky-bar-btn primary" href={whatsapp}>
        <MessageCircle size={20} />
        <span>{lang === 'hi' ? 'WhatsApp ऑर्डर' : 'Order WhatsApp'}</span>
      </a>
      <a className="sticky-bar-btn ghost" href={`tel:+91${phone}`}>
        <Phone size={20} />
        <span>{lang === 'hi' ? 'कॉल' : 'Call'}</span>
      </a>
    </div>
  );
}

export function MobileBottomNav({ lang, onNavigate, phone = SUPPORT_PHONE }) {
  const items = [
    { href: '#top', icon: <Home size={20} />, label: lang === 'hi' ? 'होम' : 'Home' },
    { href: '#products', icon: <ShoppingBag size={20} />, label: lang === 'hi' ? 'आटा' : 'Flours' },
    { href: '#visit', icon: <MapPin size={20} />, label: lang === 'hi' ? 'दुकान' : 'Visit' }
  ];

  return (
    <nav className="mobile-bottom-nav" aria-label="Mobile quick navigation">
      {items.map((item) => (
        <a key={item.href} href={item.href} onClick={onNavigate}>
          {item.icon}
          <span>{item.label}</span>
        </a>
      ))}
      <a href={`https://wa.me/91${phone}`} className="mobile-nav-wa">
        <MessageCircle size={20} />
        <span>{lang === 'hi' ? 'चैट' : 'Chat'}</span>
      </a>
    </nav>
  );
}

const SUPPORT_PHONE = '9324955085';

export function ProductCard({ product, lang, whatsapp, phone = SUPPORT_PHONE }) {
  const title = t(product.title, lang);
  const minKg = parseInt(product.minOrder, 10) || 1;
  const weights = [...new Set([minKg, minKg * 2, 5, 10])].filter((w) => w >= minKg);
  const [weight, setWeight] = useState(weights[0]);
  const total = product.priceFrom != null ? product.priceFrom * weight : null;
  const mrp = product.priceFrom != null ? Math.ceil((product.priceFrom * 1.25) / 5) * 5 : null;

  const orderUrl = `https://wa.me/91${phone}?text=${encodeURIComponent(
    total != null
      ? `Hi Bombay Chakki, I want to order ${weight}kg ${title} (approx ₹${total}).`
      : `Hi Bombay Chakki, I want to order ${weight}kg ${title}. Please share the price.`
  )}`;

  return (
    <article className={`product-card product-card--${product.variant}`} data-reveal>
      <div className="product-card-visual" aria-hidden="true">
        <span className="product-emoji">{product.emoji}</span>
      </div>
      <div className="product-orbit"><Wheat size={26} /></div>
      <span className="product-tag">{t(product.tag, lang)}</span>
      <h3>{title}</h3>
      <p>{t(product.text, lang)}</p>
      <div className="product-meta">
        {total != null ? (
          <>
            <span className="product-price">
              {lang === 'hi' ? '₹' : 'From ₹'}{product.priceFrom}/kg
              {mrp > product.priceFrom && <s className="product-mrp">₹{mrp}/kg</s>}
            </span>
            <span className="product-total">{lang === 'hi' ? '≈ ₹' : '≈ ₹'}{total}</span>
          </>
        ) : (
          <span className="product-price">{lang === 'hi' ? 'कीमत बताएँ' : 'Price on request'}</span>
        )}
        <span className="product-min">{lang === 'hi' ? 'न्यूनतम' : 'Min'} {product.minOrder}</span>
      </div>
      <div className="product-weights" role="group" aria-label={lang === 'hi' ? 'मात्रा चुनें' : 'Select quantity'}>
        {weights.map((w) => (
          <button
            key={w}
            type="button"
            className={`weight-pill ${w === weight ? 'is-active' : ''}`}
            onClick={() => setWeight(w)}
            aria-pressed={w === weight}
          >
            {w} kg
          </button>
        ))}
      </div>
      <a href={orderUrl} aria-label={`Order ${weight}kg ${title}`}>
        {lang === 'hi' ? `अभी ऑर्डर करें (${weight}kg)` : `Order ${weight}kg`} <ArrowUpRight size={17} />
      </a>
    </article>
  );
}

export function RotiComparisonVisual({ lang }) {
  return (
    <div className="roti-comparison-visual" data-reveal>
      <div className="roti-card roti-card--good">
        <span className="roti-label">{lang === 'hi' ? 'चक्की आटा' : 'Chakki Atta'}</span>
        <div className="roti-visual roti-visual--soft" />
        <ul>
          <li><Check size={14} /> {lang === 'hi' ? '8+ घंटे नरम' : 'Soft 8+ hours'}</li>
          <li><Check size={14} /> {lang === 'hi' ? 'प्राकृतिक खुशबू' : 'Natural aroma'}</li>
        </ul>
      </div>
      <div className="roti-vs">VS</div>
      <div className="roti-card roti-card--bad">
        <span className="roti-label">{lang === 'hi' ? 'फैक्टरी पैक' : 'Factory Pack'}</span>
        <div className="roti-visual roti-visual--hard" />
        <ul>
          <li><X size={14} /> {lang === 'hi' ? '2 घंटे में सख्त' : 'Hard in 2 hours'}</li>
          <li><X size={14} /> {lang === 'hi' ? 'बेजान स्वाद' : 'Flat taste'}</li>
        </ul>
      </div>
    </div>
  );
}

const DUST_COUNT = 22;

const FlourDustScene = React.lazy(() => import('./flourDust.jsx'));

class DustBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(error) {
    console.error('FlourDust crashed:', error);
  }
  componentDidMount() {
    this._onErr = (e) => this.setState({ error: e.message });
    this._onRej = (e) => this.setState({ error: (e.reason && e.reason.message) || 'unhandled rejection' });
    window.addEventListener('error', this._onErr);
    window.addEventListener('unhandledrejection', this._onRej);
  }
  componentWillUnmount() {
    window.removeEventListener('error', this._onErr);
    window.removeEventListener('unhandledrejection', this._onRej);
  }
  render() {
    if (this.state.error) {
      return <div className="flour-dust-error">FlourDust error: {String(this.state.error)}</div>;
    }
    return this.props.children;
  }
}

export function FloatingIngredients() {
  const wrapRef = useRef(null);
  const dustRef = useRef([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 1400);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const dust = dustRef.current.filter(Boolean);

    gsap.to(dust, {
      y: () => gsap.utils.random(-90, -30),
      x: () => gsap.utils.random(-26, 26),
      opacity: () => gsap.utils.random(0.12, 0.5),
      duration: () => gsap.utils.random(4.5, 9),
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: () => gsap.utils.random(0, 4)
    });

    return () => {
      gsap.killTweensOf(dust);
    };
  }, []);

  return (
    <div className="floating-ingredients" ref={wrapRef} aria-hidden="true">
      {ready && (
        <DustBoundary>
          <React.Suspense fallback={null}>
            <FlourDustScene />
          </React.Suspense>
        </DustBoundary>
      )}
      {Array.from({ length: DUST_COUNT }, (_, i) => (
        <span
          key={`dust-${i}`}
          className="flour-dust"
          ref={(el) => { if (el) dustRef.current[i] = el; }}
          style={{
            '--x': `${(i * 37 + 11) % 100}%`,
            '--y': `${(i * 53 + 7) % 100}%`,
            '--s': `${((i * 13) % 4) + 2}px`
          }}
        />
      ))}
    </div>
  );
}

export function UgcGrid({ instagram, lang }) {
  const cards = lang === 'hi'
    ? [
        { label: 'नरम रोटियाँ', sub: 'हर दिन ताज़ा पिसा', tone: 'reel-tone--gold' },
        { label: 'ताज़ा पिसा आटा', sub: 'चक्की पर आज का बैच', tone: 'reel-tone--leaf' },
        { label: 'WhatsApp ऑर्डर', sub: '2 मिनट में', tone: 'reel-tone--brick' }
      ]
    : [
        { label: 'Soft rotis daily', sub: 'Ground fresh each morning', tone: 'reel-tone--gold' },
        { label: 'Fresh flour, made daily', sub: "Today's batch on the chakki", tone: 'reel-tone--leaf' },
        { label: 'Easy WhatsApp order', sub: 'Done in 2 minutes', tone: 'reel-tone--brick' }
      ];

  return (
    <div className="ugc-grid" aria-label="Customer highlights from Instagram">
      {cards.map((card, i) => (
        <a
          key={card.label}
          href={instagram}
          target="_blank"
          rel="noreferrer"
          className={`ugc-card ${card.tone}`}
          style={{ '--i': i }}
        >
          <span className="ugc-badge">
            <Camera size={11} /> @bombaychakki
          </span>
          <span className="ugc-play" aria-hidden="true"><Play size={14} /></span>
          <p>{card.label}</p>
          <small>{card.sub}</small>
        </a>
      ))}
    </div>
  );
}

export function HelpCenter({ phone, lang }) {
  const [section, setSection] = useState('ordering');
  const [openFaq, setOpenFaq] = useState(0);

  const faqs = lang === 'hi' ? faqsHi : faqsEn;
  const troubles = lang === 'hi' ? troublesHi : troublesEn;

  const tabs = lang === 'hi'
    ? [
        { id: 'ordering', label: 'ऑर्डर' },
        { id: 'grinding', label: 'पिसाई' },
        { id: 'storage', label: 'स्टोरेज' },
        { id: 'kitchen', label: 'रसोई टिप्स' }
      ]
    : [
        { id: 'ordering', label: 'Ordering' },
        { id: 'grinding', label: 'Grinding' },
        { id: 'storage', label: 'Storage' },
        { id: 'kitchen', label: 'Kitchen Tips' }
      ];

  const waUrl = `https://wa.me/91${phone}?text=${encodeURIComponent(
    lang === 'hi'
      ? 'नमस्ते Bombay Chakki, मेरा एक सवाल है।'
      : 'Hi Bombay Chakki, I have a question.'
  )}`;

  return (
    <section className="help-center-section" id="help" data-reveal>
      <div className="section-head">
        <p className="section-kicker">{lang === 'hi' ? 'सहायता केंद्र' : 'Help Center'}</p>
        <h2>{lang === 'hi' ? 'सवाल? हम मदद के लिए हैं।' : 'Questions? We have answers.'}</h2>
        <p className="section-subtext">
          {lang === 'hi'
            ? 'ऑर्डर, पिसाई, स्टोरेज और रसोई — सब एक जगह।'
            : 'Ordering, grinding, storage and kitchen tips — all in one place.'}
        </p>
      </div>

      <div className="help-center-box">
        <div className="help-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`help-tab ${section === tab.id ? 'active' : ''}`}
              onClick={() => setSection(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="help-content">
          {section === 'kitchen' ? (
            <div className="help-trouble-list">
              {troubles.map((item, i) => (
                <details key={item.title} className="help-trouble-item" open={i === 0}>
                  <summary>{item.title}</summary>
                  <p><strong>{lang === 'hi' ? 'कारण:' : 'Cause:'}</strong> {item.cause}</p>
                  <p><strong>{lang === 'hi' ? 'समाधान:' : 'Solution:'}</strong> {item.solution}</p>
                  <p className="help-tip">💡 {item.tip}</p>
                </details>
              ))}
            </div>
          ) : (
            <div className="faq-list help-faq-list">
              {faqs[section].map((item, index) => {
                const isOpen = openFaq === index;
                return (
                  <div key={item.q} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
                    <button type="button" className="faq-question-btn" onClick={() => setOpenFaq(isOpen ? null : index)} aria-expanded={isOpen}>
                      <span><HelpCircle size={18} className="faq-icon" /> {item.q}</span>
                      <ChevronDown size={18} className={`chevron ${isOpen ? 'rotate' : ''}`} />
                    </button>
                    {isOpen && (
                      <div className="faq-answer-body" role="region">
                        <p>{item.a}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="help-center-footer">
          <p>{lang === 'hi' ? 'और सवाल?' : 'Still have a question?'}</p>
          <a href={waUrl} target="_blank" rel="noreferrer" className="ghost-button">
            <MessageCircle size={18} /> {lang === 'hi' ? 'WhatsApp पर पूछें' : 'Ask on WhatsApp'}
          </a>
        </div>
      </div>
    </section>
  );
}

export function VisitSection({ lang, googleMapsUrl, addressQuery, storeHours }) {
  const status = useStoreStatus();

  return (
    <section className="visit" id="visit" data-reveal>
      <div>
        <p className="section-kicker">{lang === 'hi' ? 'दुकान और समय' : 'Visit & hours'}</p>
        <h2>{lang === 'hi' ? 'चुनाभट्टी, Mumbai.' : 'Chunabhatti, Mumbai.'}</h2>
        <div className={`store-status-badge ${status.open ? 'is-open' : 'is-closed'}`}>
          <span className="status-dot" />
          {t(status, lang)}
        </div>
        <p className="visit-desc">
          {lang === 'hi'
            ? 'पारंपरिक चक्की प्रक्रिया देखें, ताज़ा आटा चखें और कस्टम ऑर्डर दें।'
            : 'Visit our stone chakki mill to see grinding live, sample fresh flour and place custom orders.'}
        </p>
      </div>
      <div className="store-info">
        <div className="visit-panel visit-panel--featured">
          <MapPin size={22} />
          <h3>{lang === 'hi' ? 'पता' : 'Location'}</h3>
          <p>
            Bharat Steel, Opp. Sadguru Juice Center, Chafegalli Bogda, Near Shivaji Ground,
            Near Chunabhatti Post Office, Chunabhatti, Mumbai.
          </p>
          <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="directions-link directions-link--large">
            {lang === 'hi' ? 'दिशा-निर्देश' : 'Get directions'} <ArrowUpRight size={17} />
          </a>
          <div className="map-embed-container">
            <iframe
              title="Bombay Chakki Location Map"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(addressQuery)}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
              width="100%"
              height="200"
              style={{ border: 0, display: 'block' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
        <div className="visit-panel">
          <Clock3 size={22} />
          <h3>{lang === 'hi' ? 'खुलने का समय' : 'Store Hours'}</h3>
          <div className="store-hours">
            {storeHours.map(({ day, hours }) => (
              <div key={day} className="hour-row">
                <span className="day">{day}</span>
                <span className="hours">{hours}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const faqsEn = {
  ordering: [
    { q: 'Which areas in Mumbai do you deliver to?', a: 'Chunabhatti, Chembur, Kurla, Sion, Dadar, Bandra, Ghatkopar, Wadala and nearby areas. Min order 3 kg.' },
    { q: 'How do I place an order?', a: 'Tap Order on WhatsApp, tell us flour type and quantity. We confirm price and delivery time.' }
  ],
  grinding: [
    { q: 'Can I customize grinding thickness?', a: 'Yes — Fine (rotis), Medium (paratha/puri), Coarse (bhakri/bati).' },
    { q: 'Can I bring my own grain?', a: 'Absolutely! Visit our Chunabhatti store and get it ground in front of you.' }
  ],
  storage: [
    { q: 'How long does flour stay fresh?', a: '45+ days in an airtight container in a cool, dry place when ground fresh daily.' },
    { q: 'Why are chakki rotis softer?', a: 'Low-temp stone grinding preserves wheat germ oils and moisture.' }
  ]
};

const faqsHi = {
  ordering: [
    { q: 'Mumbai में कहाँ डिलीवरी?', a: 'चुनाभट्टी, Chembur, Kurla, Sion, Dadar, Bandra, Ghatkopar, Wadala — न्यूनतम 3 kg।' },
    { q: 'ऑर्डर कैसे करें?', a: 'WhatsApp पर टैप करें, आटे का प्रकार और मात्रा बताएँ।' }
  ],
  grinding: [
    { q: 'पिसाई की मोटाई बदल सकते हैं?', a: 'हाँ — बारीक, मध्यम, या मोटी (भाकरी के लिए)।' },
    { q: 'अपना अनाज ला सकते हैं?', a: 'जी हाँ! दुकान पर आकर सामने पिसवाएँ।' }
  ],
  storage: [
    { q: 'आटा कितने दिन ताज़ा?', a: '45+ दिन airtight डिब्बे में, ठंडी सूखी जगह पर।' },
    { q: 'चक्की रोटी नरम क्यों?', a: 'धीमी पिसाई से गेहूं का तेल और नमी बचती है।' }
  ]
};

const troublesEn = [
  { title: 'Rotis turning hard?', cause: 'Factory flour lacks natural oils.', solution: 'Use lukewarm water + Bombay Chakki Sharbati Fine Grind.', tip: 'Store in cloth-lined hotbox.' },
  { title: 'Bhakri cracking?', cause: 'Millets need hot water binding.', solution: 'Knead with boiling water, press gently.', tip: 'Order Solapur Jowar or Mandya Ragi.' },
  { title: 'Rotis not puffing?', cause: 'Uneven thickness or low tawa heat.', solution: 'Roll evenly, preheat tawa well.', tip: 'Fresh flour puffs more easily.' }
];

const troublesHi = [
  { title: 'रोटी सख्त हो जाती है?', cause: 'फैक्टरी आटे में प्राकृतिक तेल कम।', solution: 'गुनगुने पानी + Sharbati Fine Grind।', tip: 'कपड़े वाले hotbox में रखें।' },
  { title: 'भाकरी टूटती है?', cause: 'मिलेट में ग्लूटन नहीं।', solution: 'उबलते पानी से गूंधें।', tip: 'Solapur Jowar या Mandya Ragi ऑर्डर करें।' },
  { title: 'रोटी नहीं फूलती?', cause: 'असमान बेलन या कम गर्म tawa।', solution: 'बीच से बेलें, tawa गर्म करें।', tip: 'ताज़ा आटा आसानी से फूलता है।' }
];

const DELIVERY_ZONES = [
  { area: 'Chunabhatti', pins: ['400022'] },
  { area: 'Sion', pins: ['400022'] },
  { area: 'Kurla', pins: ['400070'] },
  { area: 'Chembur', pins: ['400071', '400072'] },
  { area: 'Ghatkopar', pins: ['400077', '400086'] },
  { area: 'Dadar', pins: ['400014', '400028'] },
  { area: 'Bandra', pins: ['400050', '400051'] },
  { area: 'Wadala', pins: ['400024', '400031'] },
  { area: 'Matunga', pins: ['400019'] },
  { area: 'Byculla', pins: ['400011', '400027'] },
  { area: 'Tilak Nagar', pins: ['400089'] }
];

export function PincodeChecker({ phone, lang }) {
  const [value, setValue] = useState('');
  const [result, setResult] = useState(null);

  const check = () => {
    const code = value.trim();
    if (!/^\d{6}$/.test(code)) {
      setResult({
        status: 'invalid',
        text: lang === 'hi' ? 'कृपया 6 अंकों का सही PIN दर्ज करें।' : 'Please enter a valid 6-digit PIN code.'
      });
      return;
    }
    const zone = DELIVERY_ZONES.find((z) => z.pins.includes(code));
    setResult(
      zone
        ? {
            status: 'ok',
            zone,
            text: lang === 'hi'
              ? `हाँ! ${zone.area} में रोज़ डिलीवरी होती है।`
              : `Yes! We deliver daily in ${zone.area}.`
          }
        : {
            status: 'unknown',
            text: lang === 'hi'
              ? 'इस PIN के लिए अभी डिलीवरी कंफर्म नहीं — WhatsApp पर पूछें।'
              : 'Not sure about this PIN — message us on WhatsApp and we will confirm.'
          }
    );
  };

  const waUrl = `https://wa.me/91${phone}?text=${encodeURIComponent(
    lang === 'hi'
      ? `नमस्ते Bombay Chakki, क्या आप ${value} pincode पर डिलीवरी करते हैं?`
      : `Hi Bombay Chakki, do you deliver to pincode ${value}?`
  )}`;

  return (
    <section className="pincode-section" id="delivery" data-reveal>
      <div className="section-head">
        <p className="section-kicker">{lang === 'hi' ? 'डिलीवरी चेक' : 'Delivery check'}</p>
        <h2>{lang === 'hi' ? 'क्या आपके घर तक डिलीवरी होती है?' : 'Do we deliver to your home?'}</h2>
        <p className="section-subtext">
          {lang === 'hi'
            ? 'अपना pincode डालें और 10 सेकंड में जानें।'
            : 'Enter your pincode and find out in 10 seconds.'}
        </p>
      </div>

      <div className="pincode-box">
        <div className="pincode-form" role="group" aria-label={lang === 'hi' ? 'Pincode जांचें' : 'Check pincode'}>
          <MapPin size={20} className="pincode-icon" />
          <input
            type="text"
            inputMode="numeric"
            maxLength="6"
            placeholder={lang === 'hi' ? 'अपना PIN दर्ज करें' : 'Enter your PIN'}
            aria-label={lang === 'hi' ? 'Pincode' : 'PIN code'}
            value={value}
            onChange={(e) => {
              setValue(e.target.value.replace(/\D/g, ''));
              setResult(null);
            }}
            onKeyDown={(e) => e.key === 'Enter' && check()}
          />
          <button type="button" className="primary-button pincode-submit" onClick={check}>
            <Check size={18} /> {lang === 'hi' ? 'जांचें' : 'Check'}
          </button>
        </div>

        {result && (
          <div className={`pincode-result pincode-result--${result.status}`} role="status">
            {result.status === 'ok' && <span className="pincode-result-icon"><Check size={18} /></span>}
            {result.status === 'unknown' && <span className="pincode-result-icon"><HelpCircle size={18} /></span>}
            <p>
              {result.text}
              {result.zone && (
                <span className="pincode-zone-tags">
                  {DELIVERY_ZONES.filter((z) => z.area === result.zone.area).map((z) => z.pins).flat().map((p) => (
                    <span key={p}>{p}</span>
                  ))}
                </span>
              )}
            </p>
            <a href={waUrl} target="_blank" rel="noreferrer" className="ghost-button">
              <MessageCircle size={17} /> {lang === 'hi' ? 'WhatsApp पर कंफर्म करें' : 'Confirm on WhatsApp'}
            </a>
          </div>
        )}

        <div className="pincode-areas">
          <span className="pincode-areas-label">{lang === 'hi' ? 'रोज़ डिलीवरी वाले इलाके:' : 'Daily delivery zones:'}</span>
          <div className="pincode-chips">
            {DELIVERY_ZONES.map((z) => (
              <button
                key={z.area}
                type="button"
                className="pincode-chip"
                onClick={() => {
                  setValue(z.pins[0]);
                  setResult(null);
                }}
                title={z.pins.join(', ')}
              >
                {z.area}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function GrindVideoSection({ instagram, lang }) {
  return (
    <section className="grind-video-section" data-reveal>
      <div className="section-head">
        <p className="section-kicker">{lang === 'hi' ? 'चक्की लाइव' : 'Watch the chakki'}</p>
        <h2>{lang === 'hi' ? 'अपना आटा पिसते हुए देखिए।' : 'See your flour being ground, live.'}</h2>
        <p className="section-subtext">
          {lang === 'hi'
            ? 'असली चक्की की पिसाई की क्लिप — हर दिन ताज़ा, हर बार असली।'
            : 'A real clip of the stone chakki grinding — ground fresh, every single day.'}
        </p>
      </div>

      <CinematicSpotlight lang={lang}>
        <div className="video-frame">
          <PlyrVideo url="/assets/chakki-grinding.mp4" poster="/assets/bombay-chakki-hero.webp" autoplay={false} />
          <span className="video-frame-meta">
            <span className="video-frame-badge"><Camera size={12} /> {lang === 'hi' ? 'असली चक्की · रोज़ की पिसाई' : 'Real chakki · daily grind'}</span>
            <a href={instagram} target="_blank" rel="noreferrer">
              {lang === 'hi' ? 'Instagram पर और देखें →' : 'More clips on Instagram →'}
            </a>
          </span>
        </div>
      </CinematicSpotlight>
    </section>
  );
}

export function CinematicSpotlight({ children, lang = 'en' }) {
  const wrapRef = useRef(null);
  const darkRef = useRef(null);
  const coreRef = useRef(null);
  const haloRef = useRef(null);
  const hintRef = useRef(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const dark = darkRef.current;
    const core = coreRef.current;
    const halo = haloRef.current;
    const hint = hintRef.current;
    if (!wrap || !dark || !core || !halo) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const glowEl = core.querySelector('.spotlight-core-glow');
    const state = {
      tx: 0,
      ty: 0,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      last: performance.now(),
      inside: false,
      visible: false,
      started: false
    };
    let breathing = null;

    const startBreathing = () => {
      if (breathing || !glowEl) return;
      breathing = gsap.to(glowEl, {
        scale: 1.07,
        duration: 2.4,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
        overwrite: true
      });
    };
    const stopBreathing = () => {
      if (!breathing) return;
      breathing.kill();
      breathing = null;
      if (glowEl) gsap.set(glowEl, { scale: 1 });
    };

    const show = () => {
      if (state.visible) return;
      state.visible = true;
      gsap.to([dark, core, halo], { opacity: 1, duration: 0.55, ease: 'power2.out', overwrite: true });
      if (hint) {
        gsap.to(hint, { opacity: 0, y: -12, scale: 0.96, duration: 0.45, ease: 'power2.out', overwrite: true });
      }
      if (!state.started) {
        state.started = true;
        const video = wrap.querySelector('video');
        video?.play().catch(() => {});
      }
    };
    const hide = () => {
      state.inside = false;
      if (!state.visible) return;
      state.visible = false;
      stopBreathing();
      gsap.to([dark, core, halo], { opacity: 0, duration: 0.65, ease: 'power2.out', overwrite: true });
      if (hint && !state.started) {
        gsap.to(hint, { opacity: 1, y: 0, scale: 1, duration: 0.45, ease: 'power2.out', overwrite: true });
      }
    };

    const onMove = (e) => {
      const rect = wrap.getBoundingClientRect();
      state.tx = e.clientX - rect.left;
      state.ty = e.clientY - rect.top;
      if (!state.inside) {
        state.inside = true;
        state.x = state.tx;
        state.y = state.ty;
        show();
      }
    };

    const tick = (now) => {
      const dt = Math.max(1, Math.min(64, now - state.last));
      state.last = now;
      const k = 1 - Math.pow(0.92, dt / 16.7);
      const px = state.x;
      const py = state.y;
      state.x += (state.tx - state.x) * k;
      state.y += (state.ty - state.y) * k;
      state.vx = state.x - px;
      state.vy = state.y - py;
      const v = Math.hypot(state.vx, state.vy);

      if (state.visible) {
        const stretch = Math.min(0.9, v * 0.05);
        const angle = (Math.atan2(state.vy, state.vx) * 180) / Math.PI;
        const scaleX = 1 + stretch;
        const scaleY = Math.max(0.55, 1 - stretch * 0.5);
        gsap.set(core, { x: state.x, y: state.y, rotation: angle, scaleX, scaleY });
        gsap.set(halo, { x: state.x, y: state.y, rotation: angle, scaleX, scaleY });
        gsap.set(dark, { '--cx': `${state.x}px`, '--cy': `${state.y}px` });
        if (v < 0.06) startBreathing();
        else if (v > 0.4) stopBreathing();
      }
    };

    wrap.addEventListener('mousemove', onMove, { passive: true });
    wrap.addEventListener('mouseleave', hide);
    gsap.ticker.add(tick);

    return () => {
      wrap.removeEventListener('mousemove', onMove);
      wrap.removeEventListener('mouseleave', hide);
      gsap.ticker.remove(tick);
      stopBreathing();
      gsap.killTweensOf([dark, core, halo, hint]);
    };
  }, []);

  return (
    <div className="cinematic-spotlight" ref={wrapRef}>
      {children}
      <div className="spotlight-dark" ref={darkRef} aria-hidden="true" />
      <div className="spotlight-core" ref={coreRef} aria-hidden="true">
        <div className="spotlight-core-glow" />
      </div>
      <div className="spotlight-halo" ref={haloRef} aria-hidden="true" />
      <div className="spotlight-hint" ref={hintRef}>
        <span className="spotlight-hint-icon" aria-hidden="true">⌖</span>
        <span className="spotlight-hint-text">
          {lang === 'hi' ? 'रोशनी के लिए यहाँ कर्सर लाएँ' : 'Move your cursor here to light up'}
        </span>
      </div>
    </div>
  );
}
