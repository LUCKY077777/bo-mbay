import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown,
  ArrowUpRight,
  Camera,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  FlameKindling,
  HelpCircle,
  Leaf,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  PackageCheck,
  Phone,
  Play,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Wheat,
  X
} from 'lucide-react';
import './styles.css';
import './polish.css';
import {
  AnimatedValue,
  FreshnessBadge,
  FloatingIngredients,
  GrindVideoSection,
  HelpCenter,
  LangToggle,
  MobileBottomNav,
  OrderSteps,
  PincodeChecker,
  ProductCard,
  RotiComparisonVisual,
  SectionDivider,
  SocialProofStrip,
  StickyMobileBar,
  UgcGrid,
  VisitSection,
  productCatalog,
  t
} from './polish.jsx';

gsap.registerPlugin(ScrollTrigger);

gsap.config({ force3D: true });
gsap.defaults({ overwrite: 'auto' });

ScrollTrigger.config({ limitCallbacks: true, ignoreMobileResize: true });

const phone = '9324955085';
const altPhone = '9833992932';
const instagram = 'https://www.instagram.com/bombaychakki/';
const logoDark = '/assets/bombay-chakki-logo.webp';
const logoLight = '/assets/bombay-chakki-logo-light.webp';
const addressQuery = 'Bharat Steel, Opp. Sadguru Juice Center, Chafegalli Bogda, Near Chunabhatti Post Office, Chunabhatti, Mumbai';
const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(addressQuery)}`;
const whatsapp = `https://wa.me/91${phone}?text=${encodeURIComponent(
  'Hi Bombay Chakki, I want to order fresh chakki flour.'
)}`;

const products = [
  ['Chakki Atta', 'Soft, fluffy rotis with wheat ground fresh for daily meals.', 'Daily essential'],
  ['Multigrain Atta', 'A balanced blend for families who want richer nutrition.', 'High fibre'],
  ['Nachni Flour', 'Stone-ground ragi for bhakri, dosa, laddoo and breakfast bowls.', 'Mineral rich'],
  ['Jowar Flour', 'Freshly milled jowar for bhakri and lighter meals.', 'Gluten light'],
  ['Besan', 'Clean gram flour with a nutty aroma for snacks and sweets.', 'Small batch'],
  ['Custom Blend', 'Bring your preferred grain mix and get it ground your way.', 'Made to order']
];

const process = [
  ['Select', 'Pure grains are chosen for everyday taste and nutrition.'],
  ['Sort', 'Visible impurities are removed before the grain reaches the grinder.'],
  ['Clean', 'Each batch is cleaned carefully for consistency and trust.'],
  ['Grind', 'Traditional stone grinding protects aroma, texture and freshness.'],
  ['Pack', 'Flour is packed neatly while it is still fresh from the chakki.'],
  ['Deliver', 'Orders move quickly from the mill to homes across nearby Mumbai.']
];

const reels = [
  'Fresh flour, made daily',
  'Stone-ground on traditional chakki',
  'No chemicals. No preservatives.',
  'Custom grinding available'
];

const carouselSlides = [
  {
    title: { en: 'Freshly milled for your table', hi: 'आपकी थाली के लिए ताज़ा पिसा हुआ' },
    description: {
      en: 'A premium daily routine built around aroma, softness and trusted purity.',
      hi: 'खुशबू, नरमाई और भरोसेमंद शुद्धता के साथ हर दिन की शानदार शुरुआत।'
    },
    tag: { en: 'Morning ritual', hi: 'सुबह की रस्म' }
  },
  {
    title: { en: 'The chakki story, in motion', hi: 'चक्की की कहानी, हरकत में' },
    description: {
      en: 'See how each batch is cleaned, sorted and stone-ground with care.',
      hi: 'देखिए कैसे हर बैच को साफ करके पत्थर चक्की पर सावधानी से पीसा जाता है।'
    },
    tag: { en: 'Behind the grind', hi: 'पिसाई के पीछे' }
  },
  {
    title: { en: 'Made for homes and bakeries', hi: 'घर और बेकरी दोनों के लिए' },
    description: {
      en: 'From soft rotis to dense breads, every blend stays true to its grain.',
      hi: 'नरम रोटी से लेकर घने ब्रेड तक — हर मिश्रण अपने अनाज की असली पहचान बनाए रखता है।'
    },
    tag: { en: 'Custom blends', hi: 'कस्टम मिश्रण' }
  }
];

const storeHours = [
  { day: 'Monday', hours: '9:00 AM - 7:00 PM' },
  { day: 'Tuesday', hours: '9:00 AM - 7:00 PM' },
  { day: 'Wednesday', hours: '9:00 AM - 7:00 PM' },
  { day: 'Thursday', hours: '9:00 AM - 7:00 PM' },
  { day: 'Friday', hours: '9:00 AM - 7:00 PM' },
  { day: 'Saturday', hours: '10:00 AM - 6:00 PM' },
  { day: 'Sunday', hours: 'Closed' }
];

function App() {
  const rootRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'light';
  });
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'en');
  const particles = useMemo(() => Array.from({ length: 42 }, (_, i) => i), []);
  const logo = theme === 'dark' ? logoLight : logoDark;

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    localStorage.setItem('theme', nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('lang', lang);
  }, [theme, lang]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % carouselSlides.length);
    }, 4500);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    let rafId = null;
    const moveCursor = (event) => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        gsap.set('.custom-cursor-dot', { x: event.clientX, y: event.clientY });
        gsap.to('.custom-cursor-ring', {
          x: event.clientX,
          y: event.clientY,
          duration: 0.35,
          ease: 'power3.out'
        });
        rafId = null;
      });
    };

    const handleHoverEnter = () => {
      gsap.to('.custom-cursor-ring', { scale: 1.6, backgroundColor: 'rgba(216, 154, 43, 0.18)', borderColor: '#efb444', duration: 0.25 });
      gsap.to('.custom-cursor-dot', { scale: 0.5, backgroundColor: '#efb444', duration: 0.2 });
    };

    const handleHoverLeave = () => {
      gsap.to('.custom-cursor-ring', { scale: 1, backgroundColor: 'rgba(216, 154, 43, 0.04)', borderColor: 'rgba(216, 154, 43, 0.5)', duration: 0.25 });
      gsap.to('.custom-cursor-dot', { scale: 1, backgroundColor: '#d89a2b', duration: 0.2 });
    };

    let magneticHandlers = [];
    let hoverElements = [];

    const isCoarse = window.matchMedia('(pointer: coarse)').matches;

    const ctx = gsap.context(() => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      gsap.set('.custom-cursor-dot, .custom-cursor-ring', { xPercent: -50, yPercent: -50 });
      gsap.set('.nav, .hero-copy > *:not(h1), .hero-visual, .metric-pill, .hero-title-word', { autoAlpha: 0 });
      gsap.set('.brand-logo', { autoAlpha: 0 });

      const progressBar = document.querySelector('.scroll-progress');
      if (progressBar && !reduceMotion) {
        gsap.to(progressBar, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { start: 0, end: 'max', scrub: 0.3 }
        });
      }

      const magneticElements = Array.from(document.querySelectorAll('.magnetic'));
      magneticHandlers = [];

      magneticElements.forEach((element) => {
        const handleMove = (event) => {
          const rect = element.getBoundingClientRect();
          const offsetX = ((event.clientX - rect.left) / rect.width - 0.5) * 8;
          const offsetY = ((event.clientY - rect.top) / rect.height - 0.5) * 8;
          gsap.to(element, { x: offsetX, y: offsetY, duration: 0.24, ease: 'power2.out' });
        };

        const reset = () => gsap.to(element, { x: 0, y: 0, duration: 0.28, ease: 'power3.out' });

        element.addEventListener('pointermove', handleMove);
        element.addEventListener('pointerleave', reset);
        magneticHandlers.push([element, handleMove, reset]);
      });

      hoverElements = Array.from(document.querySelectorAll('a, button, input, select, .product-card, .guide-mode-card, .blend-card'));
      hoverElements.forEach((el) => {
        el.addEventListener('mouseenter', handleHoverEnter);
        el.addEventListener('mouseleave', handleHoverLeave);
      });

      if (!reduceMotion) {
        window.addEventListener('pointermove', moveCursor, { passive: true });
      }

      if (isCoarse) {
        gsap.set('.custom-cursor-dot, .custom-cursor-ring', { display: 'none' });
      }

      const processTrack = document.querySelector('.process-track--horizontal');
      if (processTrack) {
        gsap.to(processTrack, {
          scrollTrigger: {
            trigger: processTrack,
            start: 'top 80%',
            end: '+=600',
            pin: false
          }
        });

        gsap.utils.toArray('.process-track--horizontal .process-step').forEach((step, i) => {
          gsap.from(step, {
            x: 60,
            opacity: 0,
            duration: 0.7,
            delay: i * 0.08,
            ease: 'power3.out',
            scrollTrigger: { trigger: processTrack, start: 'top 85%' }
          });
        });
      }

      if (reduceMotion) {
        gsap.set('.loader', { autoAlpha: 0, pointerEvents: 'none' });
        gsap.set('.brand-logo, .nav, .hero-copy > *:not(h1), .hero-visual, .metric-pill, .hero-title-word', {
          autoAlpha: 1,
          clearProps: 'all'
        });
      } else {
        gsap.set('.loader', { autoAlpha: 0, pointerEvents: 'none' });
        gsap.set('.brand-logo', { autoAlpha: 1 });
        gsap.set('.nav', { autoAlpha: 1 });
        gsap.set('.hero-copy > *:not(h1)', { autoAlpha: 1 });
        gsap.set('.hero-visual', { autoAlpha: 1 });
        gsap.set('.metric-pill', { autoAlpha: 1 });
        gsap.set('.hero-title-word', { autoAlpha: 1 });
      }

      if (!reduceMotion) {
        gsap.to('.grain-field span', {
          y: 'random(-34, 38)',
          x: 'random(-28, 28)',
          rotation: 'random(-42, 42)',
          duration: 'random(4, 8)',
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          stagger: 0.06
        });

        gsap.to('.chakki-ring', {
          rotate: 360,
          duration: 34,
          repeat: -1,
          ease: 'none'
        });

        gsap.to('.marquee-track', {
          xPercent: -50,
          duration: 22,
          repeat: -1,
          ease: 'none'
        });
      }

      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          y: 58,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 84%' }
        });
      });

      gsap.utils.toArray('.process-step').forEach((el, index) => {
        gsap.from(el, {
          y: 44,
          opacity: 0,
          duration: 0.75,
          delay: index * 0.03,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 86%' }
        });
      });

      gsap.to('.hero-visual img', {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', scrub: true, start: 'top top', end: 'bottom top' }
      });

      if (!reduceMotion) {
        gsap.to('.hero-badge', {
          y: -4,
          duration: 3.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          stagger: 0.28
        });

        gsap.to('.visual-card', {
          y: -6,
          duration: 3.6,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut'
        });
      }

      gsap.utils.toArray('.hero-badge, .carousel-shell, .product-card, .process-step').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 84%' }
        });
      });

      gsap.utils.toArray('.section-head h2').forEach((el) => {
        gsap.from(el, {
          clipPath: 'inset(0 100% 0 0)',
          opacity: 0,
          duration: 1.1,
          ease: 'power4.out',
          scrollTrigger: { trigger: el, start: 'top 88%' }
        });
      });

      gsap.utils.toArray('.testimonial-card, .comparison-card, .tool-card, .origin-card-btn').forEach((el, i) => {
        gsap.from(el, {
          y: 40,
          opacity: 0,
          scale: 0.96,
          duration: 0.75,
          delay: (i % 4) * 0.06,
          ease: 'back.out(1.4)',
          scrollTrigger: { trigger: el, start: 'top 88%' }
        });
      });

      if (!reduceMotion) {
        gsap.utils.toArray('.product-card').forEach((card) => {
          const handleMove = (event) => {
            const rect = card.getBoundingClientRect();
            const rotateX = ((event.clientY - rect.top) / rect.height - 0.5) * -8;
            const rotateY = ((event.clientX - rect.left) / rect.width - 0.5) * 10;
            gsap.to(card, { rotateX, rotateY, duration: 0.35, ease: 'power2.out', transformPerspective: 800 });
          };
          const reset = () => gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.5, ease: 'power3.out' });
          card.addEventListener('pointermove', handleMove);
          card.addEventListener('pointerleave', reset);
          magneticHandlers.push([card, handleMove, reset]);
        });

        gsap.to('.scroll-cue', {
          y: 8,
          duration: 1.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut'
        });

        gsap.to('.product-orbit', {
          rotate: 360,
          duration: 18,
          repeat: -1,
          ease: 'none'
        });
      }

      gsap.from('.trust-strip span', {
        scale: 0.8,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'back.out(2)',
        delay: 0.8
      });

      document.querySelectorAll('.metric-pill strong').forEach((el) => {
        const text = el.textContent.trim();
        const numeric = parseFloat(text.replace(/[^\d.]/g, ''));
        if (!Number.isNaN(numeric) && text.match(/\d/) && !text.match(/[a-z]/i)) {
          const obj = { val: 0 };
          gsap.to(obj, {
            val: numeric,
            duration: 1.6,
            ease: 'power2.out',
            scrollTrigger: { trigger: el, start: 'top 90%' },
            onUpdate: () => {
              el.textContent = text.includes('%') ? `${Math.round(obj.val)}%` : Math.round(obj.val).toString();
            }
          });
        }
      });

      /* POLISH ANIMATIONS — scroll-triggered micro moments */
      gsap.utils.toArray('.section-head .section-kicker, .section-head .section-subtext').forEach((el) => {
        gsap.from(el, {
          y: 24,
          autoAlpha: 0,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 90%' }
        });
      });

      gsap.utils.toArray('.ugc-card').forEach((el, i) => {
        gsap.from(el, {
          autoAlpha: 0,
          duration: 0.7,
          delay: (i % 3) * 0.14,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.ugc-grid', start: 'top 88%' }
        });
      });

      gsap.utils.toArray('.weight-pill').forEach((el, i) => {
        gsap.from(el, {
          autoAlpha: 0,
          duration: 0.5,
          delay: 0.2 + (i % 4) * 0.08,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.product-weights', start: 'top 92%' }
        });
      });

      gsap.from('.rating-summary', {
        scale: 0.7,
        autoAlpha: 0,
        duration: 0.6,
        ease: 'back.out(1.8)',
        scrollTrigger: { trigger: '.rating-summary', start: 'top 92%' }
      });

      gsap.utils.toArray('.pincode-chip').forEach((el, i) => {
        gsap.from(el, {
          autoAlpha: 0,
          duration: 0.5,
          delay: (i % 6) * 0.05,
          ease: 'power2.out',
          scrollTrigger: { trigger: '.pincode-chips', start: 'top 94%' }
        });
      });

      gsap.utils.toArray('.footer-grid > *').forEach((el, i) => {
        gsap.from(el, {
          y: 36,
          autoAlpha: 0,
          duration: 0.8,
          delay: i * 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.footer-grid', start: 'top 88%' }
        });
      });

      if (!reduceMotion) {
        gsap.to('.product-video-wrap', {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: { trigger: '.product-video-wrap', scrub: true, start: 'top 85%', end: 'bottom 60%' }
        });

        gsap.to('.video-frame', {
          yPercent: -4,
          ease: 'none',
          scrollTrigger: { trigger: '.video-frame', scrub: true, start: 'top 85%', end: 'bottom 55%' }
        });
      }

      if (!reduceMotion) {
        const applyWave = async () => {
          try {
            if (!window.matchMedia('(min-width: 769px)').matches) return;
            const { Curtains } = await import('curtainsjs');
            if (reduceMotion) return;

            const shell = document.querySelector('.carousel-shell');
            const imgs = document.querySelectorAll('.carousel-img-wrap img');
            const track = document.querySelector('.carousel-track');
            if (!shell || !imgs.length) return;

            const curtains = new Curtains({
              container: shell,
              pixelRatio: Math.min(window.devicePixelRatio, 2),
              production: true
            });

            const vertexShader = `
              precision highp float;
              attribute vec3 aVertexPosition;
              attribute vec2 aTextureCoord;
              uniform mat4 uMVMatrix;
              uniform mat4 uPMatrix;
              uniform float uTime;
              uniform vec2 uMouse;
              uniform float uMouseStrength;
              varying vec2 vTextureCoord;
              varying vec3 vVertexPosition;
              void main() {
                vec3 vertexPosition = aVertexPosition;
                float idle = 0.04 * sin(uTime * 0.01 + vertexPosition.x * 0.02 + vertexPosition.y * 0.03);
                float dist = distance(uMouse, vertexPosition.xy);
                float ripple = cos(dist * 0.018 - uTime * 0.014) * uMouseStrength * 0.32;
                vertexPosition.z += idle + ripple;
                vVertexPosition = vertexPosition;
                vTextureCoord = aTextureCoord;
                gl_Position = uPMatrix * uMVMatrix * vec4(vertexPosition, 1.0);
              }
            `;

            const fragmentShader = `
              precision highp float;
              varying vec3 vVertexPosition;
              varying vec2 vTextureCoord;
              uniform sampler2D uSampler0;
              void main() {
                vec3 lightPosition = vec3(0.5, 0.3, 1.0);
                vec3 L = normalize(lightPosition - vVertexPosition);
                vec3 V = normalize(-vVertexPosition);
                vec3 N = normalize(vec3(-1.0, 1.0, 0.3));
                float diffuse = max(0.0, dot(N, L));
                float specular = pow(max(0.0, dot(V, reflect(-L, N))), 24.0);
                vec4 texture = texture2D(uSampler0, vTextureCoord);
                vec3 colored = texture.rgb * (0.7 + 0.3 * diffuse) + vec3(0.35) * specular;
                gl_FragColor = vec4(colored, texture.a);
              }
            `;

            const planeParams = {
              vertexShader,
              fragmentShader,
              widthSegments: 60,
              heightSegments: 40,
              uniforms: {
                uTime: { type: '1f', value: 0 },
                uMouse: { type: '2f', value: [0, 0] },
                uMouseStrength: { type: '1f', value: 0 }
              }
            };

            imgs.forEach((img) => {
              img.style.visibility = 'hidden';
              const plane = curtains.addPlane(img, planeParams);
              const targetMouse = { x: 0, y: 0 };
              let targetStrength = 0;

              plane.onMouseEnter(() => { targetStrength = 1; });
              plane.onMouseLeave(() => { targetStrength = 0; });
              plane.onMouseMove((e) => {
                const pos = plane.mouseToPlaneCoords(e.mouse);
                targetMouse.x = pos.x;
                targetMouse.y = pos.y;
              });
              plane.onRender(() => {
                const u = plane.uniforms;
                u.uTime.value++;
                u.uMouse.value[0] += (targetMouse.x - u.uMouse.value[0]) * 0.08;
                u.uMouse.value[1] += (targetMouse.y - u.uMouse.value[1]) * 0.08;
                u.uMouseStrength.value += (targetStrength - u.uMouseStrength.value) * 0.1;
              });
            });

            const refresh = () => curtains.planes.forEach((p) => p.updatePosition());
            track?.addEventListener('transitionend', refresh);
            setTimeout(refresh, 1200);
          } catch (error) {
            console.warn('Curtains wave skipped:', error);
          }
        };
        ScrollTrigger.create({
          trigger: '.carousel-shell',
          start: 'top 92%',
          once: true,
          onEnter: applyWave
        });
      }

    }, rootRef);

    return () => {
      magneticHandlers.forEach(([element, handleMove, reset]) => {
        element.removeEventListener('pointermove', handleMove);
        element.removeEventListener('pointerleave', reset);
      });
      hoverElements.forEach((el) => {
        el.removeEventListener('mouseenter', handleHoverEnter);
        el.removeEventListener('mouseleave', handleHoverLeave);
      });
      window.removeEventListener('pointermove', moveCursor);
      ctx.revert();
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main ref={rootRef}>
      <a className="skip-link" href="#freshness">Skip to content</a>
      <div className="scroll-progress" aria-hidden="true" />
      <div className="custom-cursor-dot" aria-hidden="true" />
      <div className="custom-cursor-ring" aria-hidden="true" />
      <nav className={`nav ${scrolled ? 'is-scrolled' : ''}`} aria-label="Main navigation">
        <a className="brand" href="#top" aria-label="Bombay Chakki home" onClick={closeMenu}>
          <span className="brand-mark">
            <img className="brand-logo" src={logo} alt="Bombay Chakki" />
          </span>
        </a>
        <div className={`nav-links ${menuOpen ? 'is-open' : ''}`} id="mobile-menu">
          <a href="#freshness" onClick={closeMenu}>Freshness</a>
          <a href="#products" onClick={closeMenu}>Flours</a>
          <a href="#sourcing" onClick={closeMenu}>Origin Map</a>
          <a href="#tools" onClick={closeMenu}>Smart Tools</a>
          <a href="#process" onClick={closeMenu}>{lang === 'hi' ? 'प्रक्रिया' : 'Process'}</a>
          <a href="#help" onClick={closeMenu}>{lang === 'hi' ? 'मदद' : 'Help'}</a>
          <a href="#visit" onClick={closeMenu}>{lang === 'hi' ? 'दुकान' : 'Visit'}</a>
        </div>
        <div className="nav-actions">
          <LangToggle lang={lang} setLang={setLang} />
          <button
            className="icon-button theme-toggle-btn"
            onClick={toggleTheme}
            aria-label="Toggle dark/light theme"
            title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
          >
            {theme === 'light' ? <Moon size={19} /> : <Sun size={19} />}
          </button>
          <a className="icon-button" href={instagram} target="_blank" rel="noreferrer" aria-label="Follow on Instagram" title="Follow @bombaychakki on Instagram">
            <Camera size={19} />
          </a>
          <a className="icon-button" href={whatsapp} aria-label="Order on WhatsApp" title="Order on WhatsApp">
            <MessageCircle size={19} />
          </a>
          <button className="menu-button" aria-label="Toggle menu" title="Toggle menu" aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </nav>

      <section className="hero" id="top">
        <FloatingIngredients />
        <div className="grain-field" aria-hidden="true">
          {particles.map((item) => (
            <span key={item} style={{ '--x': `${(item * 29) % 100}%`, '--y': `${(item * 47) % 100}%` }} />
          ))}
        </div>
        <div className="hero-copy">
          <p className="eyebrow"><Wheat size={17} /> Mumbai's fresh chakki flour studio</p>
          <div className="hero-pills" aria-label="Value highlights">
            <span className="hero-badge hindi">{lang === 'hi' ? 'Mumbai का प्रामाणिक आटा स्टूडियो' : "Mumbai's Authentic Flour Studio"}</span>
            <span className="hero-badge subtle">{lang === 'hi' ? 'रोज़ पत्थर चक्की' : 'Stone-ground daily'}</span>
            <span className="hero-badge order">{lang === 'hi' ? 'WhatsApp पर 2 मिनट' : 'Order in 2 mins on WhatsApp'}</span>
          </div>
          <FreshnessBadge lang={lang} />
          <h1 aria-label="Fresh flour, made daily.">
            <span className="hero-title-word">{lang === 'hi' ? 'ताज़ा आटा,' : 'Fresh flour,'}</span>
            <span className="hero-title-word accent">{lang === 'hi' ? 'रोज़ पिसा।' : 'made daily.'}</span>
          </h1>
          <p className="hero-text">
            {lang === 'hi'
              ? 'पारंपरिक चक्की पर पिसा, शुद्ध अनाज — बिना रसायन, बिना प्रिज़र्वेटिव, कस्टम पिसाई से हर दिन नरम रोटियाँ।'
              : 'Stone-ground on a traditional chakki, prepared from pure grains with no chemicals, no preservatives, and custom grinding for softer rotis every day.'}
          </p>
          <OrderSteps lang={lang} />
          <SocialProofStrip lang={lang} />
          <div className="hero-actions">
            <a className="primary-button magnetic" href={whatsapp}>
              <MessageCircle size={20} /> Order on WhatsApp
            </a>
            <a className="ghost-button magnetic" href={instagram} target="_blank" rel="noreferrer">
              <Camera size={19} /> View Instagram
            </a>
          </div>
          <div className="trust-strip" aria-label="Bombay Chakki highlights">
            <span><Check size={16} /> 100% pure</span>
            <span><Check size={16} /> Ground fresh</span>
            <span><Check size={16} /> Home delivery</span>
          </div>
        </div>
        <div className="hero-visual" aria-label="Traditional chakki grinding flour">
          <img src="/assets/bombay-chakki-hero.webp" alt="Traditional stone chakki with wheat grains and fresh flour" fetchPriority="high" decoding="async" />
          <div className="chakki-ring" aria-hidden="true">fresh daily - stone ground - pure grains - </div>
          <div className="visual-card">
            <Clock3 size={18} />
            <span>Ground fresh for each order</span>
          </div>
        </div>
        <a className="scroll-cue magnetic" href="#freshness" aria-label="Scroll to freshness section">
          <span className="scroll-cue-ring" aria-hidden="true" />
          <ArrowDown size={18} />
        </a>
      </section>

      <SectionDivider />

      <section className="metrics" data-reveal>
        <div className="metric-pill"><strong>100%</strong><span>pure grains</span></div>
        <div className="metric-pill"><strong>0</strong><span>chemicals or preservatives</span></div>
        <div className="metric-pill"><strong>Daily</strong><span>fresh grinding</span></div>
        <div className="metric-pill"><strong>Mumbai</strong><span>local delivery</span></div>
      </section>

      <section className="proof-section" id="freshness">
        <div className="section-intro" data-reveal>
          <p className="section-kicker">Pure grains. Fresh grinding. No compromise.</p>
          <h2>Designed around the thing packaged atta cannot fake: time.</h2>
        </div>
        <div className="proof-grid">
          <Feature icon={<Leaf />} title="No Chemicals" text="Clean flour made without preservatives, artificial boosters or additives." />
          <Feature icon={<FlameKindling />} title="Daily Grinding" text="Small-batch freshness that keeps aroma, taste and nutrition alive." />
          <Feature icon={<ShieldCheck />} title="Quality Tested" text="Sorting, cleaning, grinding, packing and delivery handled with care." />
          <Feature icon={<PackageCheck />} title="Custom Orders" text="Choose your grain mix and grinding preference for your kitchen." />
        </div>
      </section>

      <section className="story-band" data-reveal>
        <div>
          <p className="eyebrow"><Sparkles size={17} /> From grain to your kitchen</p>
          <h2>Atta that feels freshly made because it is.</h2>
        </div>
        <p>
          Bombay Chakki's public Instagram highlights selected grains, cleaning, stone grinding,
          fresh packing and WhatsApp ordering. The website turns that trust story into a tactile,
          premium buying experience.
        </p>
      </section>

      <SectionDivider variant="wave" />

      <section className="marquee" aria-label="Brand promise">
        <div className="marquee-track">
          {[...reels, ...reels, ...reels].map((item, index) => (
            <span key={`${item}-${index}`}><Wheat size={18} /> {item}</span>
          ))}
        </div>
      </section>

      <section className="carousel-section" data-reveal>
        <div className="section-head">
          <p className="section-kicker">A closer look</p>
          <h2>Premium flour, presented like a modern Mumbai brand.</h2>
          <p>Every detail is tuned to feel fresh, trustworthy and beautifully crafted from grain to packet.</p>
        </div>
        <div className="carousel-shell" aria-roledescription="carousel" aria-label="A closer look at Bombay Chakki">
          <div className="carousel-track" aria-live="polite" style={{ transform: `translateX(-${activeSlide * 100}%)` }}>
            {carouselSlides.map((slide, slideIndex) => (
              <article className="carousel-slide" key={t(slide.title, lang)}>
                <div className="carousel-img-wrap" style={{ '--i': slideIndex }}>
                  <img src="/assets/bombay-chakki-hero.webp" alt={t(slide.title, lang)} loading="lazy" decoding="async" />
                </div>
                <div className="carousel-content">
                  <span>{t(slide.tag, lang)}</span>
                  <h3>{t(slide.title, lang)}</h3>
                  <p>{t(slide.description, lang)}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="carousel-controls">
            <button className="carousel-nav" onClick={() => setActiveSlide((current) => (current - 1 + carouselSlides.length) % carouselSlides.length)} aria-label="Previous slide">
              <ChevronLeft size={18} />
            </button>
            <div className="carousel-dots" aria-label="Carousel pagination">
              {carouselSlides.map((slide, index) => (
                <button key={`${t(slide.title, lang)}-dot`} className={`carousel-dot ${index === activeSlide ? 'is-active' : ''}`} onClick={() => setActiveSlide(index)} aria-label={`Go to slide ${index + 1}`} />
              ))}
            </div>
            <button className="carousel-nav" onClick={() => setActiveSlide((current) => (current + 1) % carouselSlides.length)} aria-label="Next slide">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>


      <section className="products" id="products">
        <div className="section-head" data-reveal>
          <p className="section-kicker">Flour line-up</p>
          <h2>Freshly ground for homes, restaurants, cafes and bakeries.</h2>
        </div>
        <div className="product-video-wrap" data-reveal>
          <video src="/assets/chakki-opening.mp4" autoPlay muted loop playsInline preload="metadata" aria-hidden="true" />
        </div>
        <div className="product-grid">
          {productCatalog.map((product) => (
            <ProductCard key={product.slug} product={product} lang={lang} whatsapp={whatsapp} phone={phone} />
          ))}
        </div>
      </section>

      <SectionDivider />

      <section className="smart-tools-section" id="tools">
        <div className="section-head" data-reveal>
          <p className="section-kicker">Interactive Studio</p>
          <h2>Smart tools for your family's daily flour needs.</h2>
        </div>
        <div className="tools-grid">
          <AttaCalculator phone={phone} />
          <CustomBlendBuilder phone={phone} />
          <GrindingThicknessGuide phone={phone} />
        </div>
      </section>

      <GrainSourcingMap phone={phone} />

      <ChakkiVsFactoryComparison lang={lang} />

      <section className="process" id="process" data-reveal>
        <div className="section-head" data-reveal>
          <p className="section-kicker">{lang === 'hi' ? 'चक्की का सफ़र' : 'The chakki route'}</p>
          <h2>{lang === 'hi' ? 'हर बोरी की एक कहानी।' : 'Every bag has a visible journey.'}</h2>
        </div>
        <div className="process-scroll-wrap">
          <p className="process-scroll-hint"><ChevronRight size={16} /> {lang === 'hi' ? 'स्वाइप करें' : 'Swipe to explore'}</p>
          <div className="process-track process-track--horizontal">
            {process.map(([step, text], i) => (
              <div className="process-step" key={step}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                <h3>{step}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="social-strip" data-reveal>
        <div>
          <p className="section-kicker">{lang === 'hi' ? 'Instagram से' : 'Instagram energy'}</p>
          <h2>{lang === 'hi' ? 'असली ग्राहक, असली रोटियाँ।' : 'Short reels, clear claims, strong trust cues.'}</h2>
          <a className="text-link" href={instagram} target="_blank" rel="noreferrer">
            @bombaychakki <ChevronRight size={18} />
          </a>
        </div>
        <UgcGrid instagram={instagram} lang={lang} />
      </section>

      <GrindVideoSection instagram={instagram} lang={lang} />

      <section className="testimonials" id="reviews" data-reveal>
        <div className="section-head">
          <p className="section-kicker">{lang === 'hi' ? 'Mumbai के घरों और रसोई का भरोसा' : 'Loved by homes and kitchens across Mumbai'}</p>
          <h2>{lang === 'hi' ? '5-Star ग्राहक समीक्षाएँ' : '5-Star Customer Reviews'}</h2>
          <div className="rating-summary">
            <span className="rating-stars" aria-hidden="true">★★★★★</span>
            <strong>4.9/5</strong>
            <span>{lang === 'hi' ? '· 500+ verified reviews' : '· 500+ verified reviews'}</span>
          </div>
          <p className="section-subtext">{lang === 'hi' ? 'घर की रसोइयों, माताओं और local cafés का भरोसा देखिए।' : 'See why home cooks, mothers, and local cafés trust Bombay Chakki for daily purity.'}</p>
        </div>
        <div className="testimonial-grid">
          <article className="testimonial-card">
            <div className="testimonial-top">
              <span className="testimonial-avatar" aria-hidden="true">SS</span>
              <div className="testimonial-author">
                <strong>{lang === 'hi' ? 'Sunita Sharma, चुनाभट्टी' : 'Sunita Sharma, Chunabhatti'}</strong>
                <span className="verified-badge"><Check size={12} /> {lang === 'hi' ? 'Verified' : 'Verified'}</span>
              </div>
            </div>
            <div className="stars" aria-label="5 star rating">⭐⭐⭐⭐⭐</div>
            <p>“{lang === 'hi' ? 'रोटियाँ दोपहर तक भी नरम रहती हैं, यहाँ तक कि बच्चों के lunch box में भी! पैकेट खोलते ही ताज़े गेहूं की खुशबू कमाल की है।' : 'The rotis stay soft till dinner even in my kids school lunch boxes! The aroma of fresh wheat when you open the bag is unreal.'}”</p>
          </article>
          <article className="testimonial-card">
            <div className="testimonial-top">
              <span className="testimonial-avatar" aria-hidden="true">VP</span>
              <div className="testimonial-author">
                <strong>{lang === 'hi' ? 'Vikram Patil, दादर' : 'Vikram Patil, Dadar'}</strong>
                <span className="verified-badge"><Check size={12} /> {lang === 'hi' ? 'Verified' : 'Verified'}</span>
              </div>
            </div>
            <div className="stars" aria-label="5 star rating">⭐⭐⭐⭐⭐</div>
            <p>“{lang === 'hi' ? 'रोज़ की भाकरी के लिए Solapur Jowar का आटा लेते हैं। स्वाद और बनावट बिल्कुल गाँव की असली ज्वार की तरह।' : 'We order Solapur Jowar flour for daily bhakri. The texture and taste are just like authentic village-ground jowar.'}”</p>
          </article>
          <article className="testimonial-card">
            <div className="testimonial-top">
              <span className="testimonial-avatar" aria-hidden="true">PM</span>
              <div className="testimonial-author">
                <strong>{lang === 'hi' ? 'Priya Mehta, Chembur' : 'Priya Mehta, Chembur'}</strong>
                <span className="verified-badge"><Check size={12} /> {lang === 'hi' ? 'Verified' : 'Verified'}</span>
              </div>
            </div>
            <div className="stars" aria-label="5 star rating">⭐⭐⭐⭐⭐</div>
            <p>“{lang === 'hi' ? 'Custom blend studio शानदार है। 70% गेहूं + 20% रागी + 10% चना ताज़ा पिसवाती हूँ। WhatsApp ऑर्डर 1 मिनट में।' : 'The custom blend studio is a game changer. I get 70% wheat + 20% ragi + 10% chana ground fresh. WhatsApp ordering takes 1 minute.'}”</p>
          </article>
          <article className="testimonial-card">
            <div className="testimonial-top">
              <span className="testimonial-avatar" aria-hidden="true">RS</span>
              <div className="testimonial-author">
                <strong>{lang === 'hi' ? 'Rajesh Shah, Kurla' : 'Rajesh Shah, Kurla'}</strong>
                <span className="verified-badge"><Check size={12} /> {lang === 'hi' ? 'Verified' : 'Verified'}</span>
              </div>
            </div>
            <div className="stars" aria-label="5 star rating">⭐⭐⭐⭐⭐</div>
            <p>“{lang === 'hi' ? 'Kurla तक बहुत तेज़ डिलीवरी। साफ, मिलावट-रहित आटा, बिल्कुल zero chemicals — आज के Mumbai में यह दुर्लभ है।' : 'Super fast delivery to Kurla. Clean, unadulterated flour with zero chemicals. That is rare in Mumbai nowadays.'}”</p>
          </article>
        </div>
      </section>

      <HelpCenter phone={phone} lang={lang} />

      <VisitSection lang={lang} googleMapsUrl={googleMapsUrl} addressQuery={addressQuery} storeHours={storeHours} />

      <PincodeChecker phone={phone} lang={lang} />

      <WhatsappWidget phone={phone} logo={logoLight} whatsapp={whatsapp} />

      <StickyMobileBar phone={phone} whatsapp={whatsapp} lang={lang} />
      <MobileBottomNav lang={lang} onNavigate={closeMenu} phone={phone} />

      <footer>
        <div className="footer-grid">
          <div className="footer-brand">
            <h2>{lang === 'hi' ? 'आज की ताज़ा पिसाई, घर ले आइए।' : 'Bring home today\u2019s grind.'}</h2>
            <p>{lang === 'hi' ? 'Bombay Chakki से कॉल या WhatsApp पर ताज़ा आटा ऑर्डर करें।' : 'Order fresh flour from Bombay Chakki by call or WhatsApp.'}</p>
            <div className="footer-actions">
              <a className="primary-button" href={whatsapp}><MessageCircle size={20} /> WhatsApp {phone}</a>
              <a className="ghost-button" href={`tel:+91${phone}`}><Phone size={19} /> Call {phone}</a>
              <a className="ghost-button" href={instagram} target="_blank" rel="noreferrer"><Camera size={19} /> @bombaychakki</a>
            </div>
          </div>
          <div className="footer-col">
            <h3>{lang === 'hi' ? 'हमारी रेंज' : 'Our Range'}</h3>
            <ul className="footer-links">
              {productCatalog.map((product) => (
                <li key={product.slug}>
                  <a href="#products">{product.name}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h3>{lang === 'hi' ? 'पेज' : 'Pages'}</h3>
            <ul className="footer-links">
              <li><a href="#hero">{lang === 'hi' ? 'होम' : 'Home'}</a></li>
              <li><a href="#products">{lang === 'hi' ? 'आटा रेंज' : 'Flour Range'}</a></li>
              <li><a href="#tools">{lang === 'hi' ? 'स्मार्ट टूल्स' : 'Smart Tools'}</a></li>
              <li><a href="#process">{lang === 'hi' ? 'हमारी प्रक्रिया' : 'Our Process'}</a></li>
              <li><a href="#reviews">{lang === 'hi' ? 'समीक्षाएँ' : 'Reviews'}</a></li>
              <li><a href="#visit">{lang === 'hi' ? 'हमसे मिलें' : 'Visit Us'}</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h3>{lang === 'hi' ? 'हमसे जुड़ें' : 'Connect'}</h3>
            <ul className="footer-links footer-contact">
              <li><a href={`tel:+91${phone}`}><Phone size={15} /> +91 {phone}</a></li>
              <li><a href={`tel:+91${altPhone}`}><Phone size={15} /> +91 {altPhone}</a></li>
              <li><a href={instagram} target="_blank" rel="noreferrer"><Camera size={15} /> @bombaychakki</a></li>
              <li><a href={whatsapp}><MessageCircle size={15} /> WhatsApp ऑर्डर</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Bombay Chakki · {lang === 'hi' ? 'सभी अधिकार सुरक्षित' : 'All rights reserved'}</p>
          <p className="footer-tagline">{lang === 'hi' ? 'पत्थर चक्की से, मुंबई की रसोई तक' : 'Stone-ground fresh, in the heart of Mumbai'}</p>
        </div>
      </footer>
    </main>
  );
}

function Feature({ icon, title, text }) {
  return (
    <article className="feature-card" data-reveal>
      <div>{icon}</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

function AttaCalculator({ phone }) {
  const [members, setMembers] = useState(4);
  const [rotisPerMeal, setRotisPerMeal] = useState(3);
  const [mealsPerDay, setMealsPerDay] = useState(2);

  const dailyFlourGrams = members * rotisPerMeal * mealsPerDay * 28;
  const monthlyKg = Math.round((dailyFlourGrams * 30) / 1000);
  const recommendedWheatKg = Math.max(1, Math.round(monthlyKg * 0.8));
  const recommendedBlendKg = Math.max(1, Math.round(monthlyKg * 0.2));

  const calcWhatsappUrl = `https://wa.me/91${phone}?text=${encodeURIComponent(
    `Hi Bombay Chakki, for my family of ${members} people, I calculated ~${monthlyKg}kg flour per month (${recommendedWheatKg}kg Chakki Atta + ${recommendedBlendKg}kg Multigrain/Ragi). I want to place an order.`
  )}`;

  return (
    <div className="tool-card calculator-card" data-reveal>
      <div className="tool-head">
        <span className="tool-badge">Smart Calculator</span>
        <h3>Family Atta Calculator</h3>
        <p>Calculate your family's exact monthly flour requirement and order fresh batch in seconds.</p>
      </div>

      <div className="calc-inputs">
        <div className="calc-group">
          <label>Family Members: <strong>{members} {members === 1 ? 'person' : 'people'}</strong></label>
          <div className="counter-row">
            <button type="button" onClick={() => setMembers(m => Math.max(1, m - 1))}>-</button>
            <input
              type="range"
              min="1"
              max="15"
              value={members}
              onChange={(e) => setMembers(Number(e.target.value))}
            />
            <button type="button" onClick={() => setMembers(m => Math.min(20, m + 1))}>+</button>
          </div>
        </div>

        <div className="calc-group">
          <label>Rotis per person per meal: <strong>{rotisPerMeal} rotis</strong></label>
          <div className="counter-row">
            <button type="button" onClick={() => setRotisPerMeal(r => Math.max(1, r - 1))}>-</button>
            <input
              type="range"
              min="1"
              max="8"
              value={rotisPerMeal}
              onChange={(e) => setRotisPerMeal(Number(e.target.value))}
            />
            <button type="button" onClick={() => setRotisPerMeal(r => Math.min(10, r + 1))}>+</button>
          </div>
        </div>

        <div className="calc-group">
          <label>Meals per day: <strong>{mealsPerDay} {mealsPerDay === 1 ? 'meal' : 'meals'}</strong></label>
          <div className="pill-selector">
            <button type="button" className={mealsPerDay === 1 ? 'active' : ''} onClick={() => setMealsPerDay(1)}>1 Meal</button>
            <button type="button" className={mealsPerDay === 2 ? 'active' : ''} onClick={() => setMealsPerDay(2)}>2 Meals (Lunch & Dinner)</button>
            <button type="button" className={mealsPerDay === 3 ? 'active' : ''} onClick={() => setMealsPerDay(3)}>3 Meals</button>
          </div>
        </div>
      </div>

      <div className="calc-result">
        <div className="result-metric">
          <span>Estimated Monthly Requirement</span>
          <strong>~{monthlyKg} kg / month</strong>
        </div>
        <div className="result-breakdown">
          💡 Suggested split: <strong>{recommendedWheatKg}kg Chakki Atta</strong> + <strong>{recommendedBlendKg}kg Multigrain/Ragi</strong>
        </div>
        <a className="primary-button full-width" href={calcWhatsappUrl} target="_blank" rel="noreferrer">
          <MessageCircle size={19} /> Order {monthlyKg}kg on WhatsApp
        </a>
      </div>
    </div>
  );
}

function CustomBlendBuilder({ phone }) {
  const [wheat, setWheat] = useState(70);
  const [ragi, setRagi] = useState(10);
  const [jowar, setJowar] = useState(10);
  const [chana, setChana] = useState(10);

  const totalPercent = wheat + ragi + jowar + chana;

  const blendWhatsappUrl = `https://wa.me/91${phone}?text=${encodeURIComponent(
    `Hi Bombay Chakki, I want a custom flour blend: ${wheat}% Wheat, ${ragi}% Ragi (Nachni), ${jowar}% Jowar, ${chana}% Chana (Besan). Please quote price and delivery.`
  )}`;

  const highFibre = ragi + jowar >= 20;
  const highProtein = chana >= 15;
  const lowGi = ragi + jowar + chana >= 30;

  return (
    <div className="tool-card blend-builder-card" data-reveal>
      <div className="tool-head">
        <span className="tool-badge">Custom Blend Studio</span>
        <h3>Design Your Own Multigrain Atta</h3>
        <p>Choose your ratio of pure stone-ground grains tailored for your family's health.</p>
      </div>

      <div className="blend-sliders">
        <div className="blend-slider-group">
          <div className="slider-label">
            <span>🌾 Sharbati Wheat</span>
            <strong>{wheat}%</strong>
          </div>
          <input
            type="range"
            min="30"
            max="100"
            step="5"
            value={wheat}
            onChange={(e) => setWheat(Number(e.target.value))}
          />
        </div>

        <div className="blend-slider-group">
          <div className="slider-label">
            <span>🪵 Nachni / Ragi (Calcium & Fibre)</span>
            <strong>{ragi}%</strong>
          </div>
          <input
            type="range"
            min="0"
            max="40"
            step="5"
            value={ragi}
            onChange={(e) => setRagi(Number(e.target.value))}
          />
        </div>

        <div className="blend-slider-group">
          <div className="slider-label">
            <span>🌱 Jowar (Gluten-Light)</span>
            <strong>{jowar}%</strong>
          </div>
          <input
            type="range"
            min="0"
            max="40"
            step="5"
            value={jowar}
            onChange={(e) => setJowar(Number(e.target.value))}
          />
        </div>

        <div className="blend-slider-group">
          <div className="slider-label">
            <span>🧆 Chana / Besan (High Protein)</span>
            <strong>{chana}%</strong>
          </div>
          <input
            type="range"
            min="0"
            max="40"
            step="5"
            value={chana}
            onChange={(e) => setChana(Number(e.target.value))}
          />
        </div>
      </div>

      <div className="blend-health-tags">
        <span className={`health-tag ${lowGi ? 'active' : ''}`}>⚡ Low Glycemic Index</span>
        <span className={`health-tag ${highProtein ? 'active' : ''}`}>💪 Protein Rich</span>
        <span className={`health-tag ${highFibre ? 'active' : ''}`}>🌿 High Fibre & Easy Digestion</span>
      </div>

      <div className="blend-summary">
        <div className="blend-ratio-bar">
          <div style={{ width: `${(wheat / totalPercent) * 100}%`, background: '#d89a2b' }} title={`Wheat ${wheat}%`} />
          <div style={{ width: `${(ragi / totalPercent) * 100}%`, background: '#963d2a' }} title={`Ragi ${ragi}%`} />
          <div style={{ width: `${(jowar / totalPercent) * 100}%`, background: '#efb444' }} title={`Jowar ${jowar}%`} />
          <div style={{ width: `${(chana / totalPercent) * 100}%`, background: '#1f6247' }} title={`Chana ${chana}%`} />
        </div>

        <a className="primary-button full-width" href={blendWhatsappUrl} target="_blank" rel="noreferrer">
          <MessageCircle size={19} /> Order Custom Blend ({wheat}% / {ragi}% / {jowar}% / {chana}%)
        </a>
      </div>
    </div>
  );
}

function GrindingThicknessGuide({ phone }) {
  const [selectedThickness, setSelectedThickness] = useState('fine');

  const thicknessOptions = {
    fine: {
      title: 'Fine Grind (Bareek)',
      tagline: 'Silky Fine Powder',
      bestFor: 'Phulka Rotis, Fluffy Soft Chapatis, Tandoori Naan',
      rotiSoftness: '12+ Hours Soft Roti Guarantee',
      textureGauge: 85,
      desc: 'Ground ultra-smooth on traditional low-heat stones. Perfect for daily family rotis that stay soft all day in lunch boxes.',
      recommended: 'Sharbati Wheat Atta'
    },
    medium: {
      title: 'Medium Grind (Madhyam)',
      tagline: 'Traditional Balanced Texture',
      bestFor: 'Layered Parathas, Crispy Puri, Daily Rotis',
      rotiSoftness: 'Rich Texture & Great Aroma',
      textureGauge: 50,
      desc: 'Standard chakki mill texture. Retains natural grain bran particles for wholesome fibre and authentic aroma.',
      recommended: 'Multigrain & Sharbati Mix'
    },
    coarse: {
      title: 'Coarse Grind (Daradara)',
      tagline: 'Rustic Grainy Grind',
      bestFor: 'Jowar & Ragi Bhakri, Bati, Churma, Dosa Batter',
      rotiSoftness: 'Traditional Hearty Bhakri',
      textureGauge: 20,
      desc: 'Coarsely stone-ground for traditional millet bhakri, bati, and high-fibre healthy breakfast recipes.',
      recommended: 'Jowar, Nachni & Chana Flour'
    }
  };

  const current = thicknessOptions[selectedThickness];

  const thicknessWhatsappUrl = `https://wa.me/91${phone}?text=${encodeURIComponent(
    `Hi Bombay Chakki, I want to order fresh flour with custom grinding thickness: ${current.title}. Please guide me on price and availability.`
  )}`;

  return (
    <div className="tool-card thickness-guide-card" data-reveal>
      <div className="tool-head">
        <span className="tool-badge">Grinding Texture Guide</span>
        <h3>Custom Grinding Thickness</h3>
        <p>Choose your preferred grinding thickness for softer rotis or crispier bhakris.</p>
      </div>

      <div className="thickness-tabs">
        <button
          type="button"
          className={`thickness-tab ${selectedThickness === 'fine' ? 'active' : ''}`}
          onClick={() => setSelectedThickness('fine')}
        >
          <span>🌾 Fine</span>
          <small>Ultra Smooth</small>
        </button>
        <button
          type="button"
          className={`thickness-tab ${selectedThickness === 'medium' ? 'active' : ''}`}
          onClick={() => setSelectedThickness('medium')}
        >
          <span>⚖️ Medium</span>
          <small>Balanced</small>
        </button>
        <button
          type="button"
          className={`thickness-tab ${selectedThickness === 'coarse' ? 'active' : ''}`}
          onClick={() => setSelectedThickness('coarse')}
        >
          <span>🪵 Coarse</span>
          <small>Grainy</small>
        </button>
      </div>

      <div className="thickness-detail">
        <div className="detail-header">
          <h4>{current.title}</h4>
          <span className="softness-badge">✨ {current.rotiSoftness}</span>
        </div>
        <p className="thickness-desc">{current.desc}</p>

        <div className="thickness-specs">
          <div className="spec-row">
            <span>Best Suited For:</span>
            <strong>{current.bestFor}</strong>
          </div>
          <div className="spec-row">
            <span>Recommended Grain:</span>
            <strong>{current.recommended}</strong>
          </div>
        </div>

        <div className="texture-visual">
          <div className="visual-label">
            <span>Fineness Level</span>
            <strong>{current.textureGauge}% Fine</strong>
          </div>
          <div className="gauge-track">
            <div className="gauge-fill" style={{ width: `${current.textureGauge}%` }} />
          </div>
        </div>
      </div>

      <div className="thickness-action">
        <a className="primary-button full-width" href={thicknessWhatsappUrl} target="_blank" rel="noreferrer">
          <MessageCircle size={19} /> Order {current.title} Flour
        </a>
      </div>
    </div>
  );
}

function GrainSourcingMap({ phone }) {
  const [activeOrigin, setActiveOrigin] = useState('mp-sehore');

  const origins = [
    {
      id: 'mp-sehore',
      state: 'Madhya Pradesh',
      district: 'Sehore',
      grain: 'Sharbati Wheat',
      tag: 'Naturally Sweet & Golden',
      badge: '100% Pure Origin',
      transitTime: '24 Hours to Mill',
      soil: 'Rich Black Soil of Malwa Plateau',
      features: ['High natural gluten quality for soft rotis', 'No artificial polished coating', 'Absorbs more water for longer roti softness'],
      description: 'Grown in the rich fertile black soil of Sehore, MP. Sharbati wheat grains are naturally heavy, golden, and sweet, producing rotis that stay soft up to 12 hours.',
      whatsappMsg: 'Hi Bombay Chakki, I want to order fresh Chakki Atta made from Sehore MP Sharbati Wheat.'
    },
    {
      id: 'mah-solapur',
      state: 'Maharashtra',
      district: 'Solapur',
      grain: 'Moti Jowar (White Sorghum)',
      tag: 'Gluten-Free & Light',
      badge: 'Solapur Special',
      transitTime: '18 Hours to Mill',
      soil: 'Sun-baked Decan Plateau',
      features: ['Rich in dietary fibre and minerals', 'Easy on stomach and digestion', 'Stone-ground coarse for authentic bhakri'],
      description: 'Solapur is famous across India for the finest quality Moti Jowar. Naturally sun-dried and sorted for clean, aromatic bhakris.',
      whatsappMsg: 'Hi Bombay Chakki, I want to order fresh stone-ground Solapur Jowar Flour.'
    },
    {
      id: 'kar-mandya',
      state: 'Karnataka',
      district: 'Mandya & Hassan',
      grain: 'Organic Nachni / Ragi',
      tag: 'Calcium & Iron Powerhouse',
      badge: 'Superfood Origin',
      transitTime: '30 Hours to Mill',
      soil: 'High Altitude Red Soil',
      features: ['High calcium for bone strength', 'Low Glycemic Index for diabetes care', 'Great for baby food, dosa & ragi mudde'],
      description: 'Handpicked organic finger millet (Ragi) sourced directly from South Karnataka farmers. Ground cool on stone chakkis to preserve delicate nutrients.',
      whatsappMsg: 'Hi Bombay Chakki, I want to order fresh stone-ground Karnataka Ragi (Nachni) Flour.'
    },
    {
      id: 'raj-nagaur',
      state: 'Rajasthan',
      district: 'Nagaur',
      grain: 'Desi Pearl Bajra',
      tag: 'Winter Warmth & Iron',
      badge: 'Traditional Grain',
      transitTime: '36 Hours to Mill',
      soil: 'Arid Sandy Soil',
      features: ['Abundant iron and magnesium', 'Provides warmth and stamina in winters', 'Earthy aroma with butter bhakri'],
      description: 'Nagaur’s desert-grown Desi Bajra yields dense, fragrant grains that make robust, flavorful bhakris perfect for wholesome family nutrition.',
      whatsappMsg: 'Hi Bombay Chakki, I want to order fresh stone-ground Nagaur Bajra Flour.'
    },
    {
      id: 'mp-indore',
      state: 'Madhya Pradesh',
      district: 'Indore & Ujjain',
      grain: 'Desi Chana (Gram)',
      tag: 'Pure Protein Besan',
      badge: 'Small Batch Sorted',
      transitTime: '24 Hours to Mill',
      soil: 'Central Malwa Plain',
      features: ['Nutty, fragrant aroma when roasted', 'Zero mixed pulse additives', 'Ideal for snacks, sweets & daily chilla'],
      description: 'Whole yellow chana unpolished and thoroughly cleaned before slow grinding. Produces aromatic, light besan that elevates snacks and curries.',
      whatsappMsg: 'Hi Bombay Chakki, I want to order fresh small-batch Chana (Besan) Flour.'
    }
  ];

  const activeData = origins.find((o) => o.id === activeOrigin) || origins[0];
  const sourcingWhatsappUrl = `https://wa.me/91${phone}?text=${encodeURIComponent(activeData.whatsappMsg)}`;

  return (
    <section className="sourcing-section" id="sourcing" data-reveal>
      <div className="section-head">
        <p className="section-kicker">Farm to Chakki Traceability</p>
        <h2>Pure grain origins. Directly from India's finest farms.</h2>
        <p className="section-subtext">
          We source unpolished, whole grains directly from trusted farming regions across India and stone-grind them fresh in Chunabhatti, Mumbai.
        </p>
      </div>

      <div className="sourcing-container">
        <div className="sourcing-sidebar">
          {origins.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`origin-card-btn ${activeOrigin === item.id ? 'is-active' : ''}`}
              onClick={() => setActiveOrigin(item.id)}
            >
              <div className="origin-card-top">
                <span className="origin-state">{item.state}</span>
                <span className="origin-badge">{item.badge}</span>
              </div>
              <strong className="origin-grain">{item.grain}</strong>
              <small className="origin-district"><MapPin size={13} /> {item.district}</small>
            </button>
          ))}
        </div>

        <div className="sourcing-display-card" key={activeOrigin}>
          <div className="display-card-header">
            <div className="origin-location-pill">
              <MapPin size={16} /> {activeData.district}, {activeData.state}
            </div>
            <span className="transit-badge">🚀 {activeData.transitTime}</span>
          </div>

          <h3 className="grain-title">{activeData.grain}</h3>
          <p className="grain-tagline">✨ {activeData.tag}</p>
          <p className="grain-description">{activeData.description}</p>

          <div className="grain-meta-grid">
            <div className="meta-box">
              <span>Growing Soil & Climate</span>
              <strong>{activeData.soil}</strong>
            </div>
            <div className="meta-box">
              <span>Mumbai Chakki Location</span>
              <strong>Chunabhatti Studio</strong>
            </div>
          </div>

          <div className="grain-features">
            <h4>Purity & Quality Highlights:</h4>
            <ul>
              {activeData.features.map((feat, idx) => (
                <li key={idx}>
                  <Check size={16} className="check-icon" /> {feat}
                </li>
              ))}
            </ul>
          </div>

          <div className="sourcing-action">
            <a href={sourcingWhatsappUrl} target="_blank" rel="noreferrer" className="primary-button full-width">
              <MessageCircle size={19} /> Order Fresh {activeData.grain} on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ChakkiVsFactoryComparison({ lang }) {
  return (
    <section className="comparison-section" id="comparison" data-reveal>
      <div className="section-head">
        <p className="section-kicker">{lang === 'hi' ? 'शुद्धता का फर्क' : 'The Purity Difference'}</p>
        <h2>{lang === 'hi' ? 'पत्थर चक्की vs फैक्टरी पैक आटा' : 'Traditional Stone Chakki vs Factory Packaged Atta'}</h2>
        <p className="section-subtext">
          {lang === 'hi'
            ? 'जानिए क्यों असली पत्थर-पिसा आटा नरमाई, गेहूं के पोषक तत्व और असली खुशबू बचाए रखता है, बनिस्बत बड़ी फैक्टरियों के आटे के।'
            : 'See why real stone-ground flour preserves natural softness, wheat germ nutrients, and authentic aroma compared to mass factory flour.'}
        </p>
      </div>

      <div className="comparison-grid">
        <div className="comparison-card chakki-card">
          <div className="card-badge gold">✨ {lang === 'hi' ? 'Bombay Chakki गारंटी' : 'Bombay Chakki Guarantee'}</div>
          <h3>{lang === 'hi' ? 'पारंपरिक पत्थर चक्की' : 'Traditional Stone Chakki'}</h3>
          <p className="card-tagline">{lang === 'hi' ? 'धीमी पिसाई • 100% साबुत अनाज • रोज़ ताज़ा' : 'Slow Ground • 100% Whole Grain • Fresh Daily'}</p>

          <ul className="comparison-list">
            <li><Check size={18} className="icon-good" /> <div><strong>{lang === 'hi' ? 'कम तापमान (<40°C):' : 'Low Temperature (<40°C):'}</strong> {lang === 'hi' ? 'गर्मी से नष्ट होने वाले B-Vitamins और प्राकृतिक गेहूं तेल सुरक्षित रहते हैं।' : 'Preserves heat-sensitive B-Vitamins & natural wheat oils.'}</div></li>
            <li><Check size={18} className="icon-good" /> <div><strong>{lang === 'hi' ? '100% साबुत अनाज का चोकर:' : '100% Whole Grain Bran:'}</strong> {lang === 'hi' ? 'भरपूर फाइबर — हल्का और आसान पाचन।' : 'Rich in dietary fibre for lighter, easier digestion.'}</div></li>
            <li><Check size={18} className="icon-good" /> <div><strong>{lang === 'hi' ? 'ऑर्डर पर ताज़ा पिसाई:' : 'Milled Fresh For Order:'}</strong> {lang === 'hi' ? 'पिसाई के कुछ ही घंटों में आपकी रसोई तक।' : 'Reaches your kitchen within hours of grinding.'}</div></li>
            <li><Check size={18} className="icon-good" /> <div><strong>{lang === 'hi' ? '12+ घंटे नरम रोटियाँ:' : '12+ Hours Soft Rotis:'}</strong> {lang === 'hi' ? 'प्राकृतिक नमी बनी रहती है — रोटियाँ दिन भर फूली रहती हैं।' : 'Retains natural grain moisture so rotis stay fluffy all day.'}</div></li>
            <li><Check size={18} className="icon-good" /> <div><strong>{lang === 'hi' ? 'Zero मिलावट:' : 'Zero Additives:'}</strong> {lang === 'hi' ? 'ना प्रिज़र्वेटिव, ना anti-caking agent, ना ब्लीचिंग।' : 'No preservatives, anti-caking agents, or chemical bleaching.'}</div></li>
          </ul>
        </div>

        <div className="comparison-card factory-card">
          <div className="card-badge muted">❌ {lang === 'hi' ? 'फैक्टरी पैक आटा' : 'Factory Packaged Atta'}</div>
          <h3>{lang === 'hi' ? 'दुकानों का पैक आटा' : 'Store Packaged Flour'}</h3>
          <p className="card-tagline">{lang === 'hi' ? 'हाई-स्पीड रोलर्स • महीनों पुराना • ब्लीच किया हुआ' : 'High-Speed Rollers • Stored for Months • Bleached'}</p>

          <ul className="comparison-list">
            <li><X size={18} className="icon-bad" /> <div><strong>{lang === 'hi' ? 'तेज़ घर्षण गर्मी (90°C+):' : 'High Friction Heat (90°C+):'}</strong> {lang === 'hi' ? 'गेहूं के प्राकृतिक तेल और पोषक तत्व जल जाते हैं।' : 'Burns natural wheat germ oil and key nutrients.'}</div></li>
            <li><X size={18} className="icon-bad" /> <div><strong>{lang === 'hi' ? 'चोकर निकाल दिया जाता है:' : 'Bran Stripped Away:'}</strong> {lang === 'hi' ? 'भारी प्रोसेसिंग से ज़रूरी फाइबर खत्म।' : 'Heavy processing removes essential dietary fiber.'}</div></li>
            <li><X size={18} className="icon-bad" /> <div><strong>{lang === 'hi' ? 'गोदामों में महीनों पुराना:' : 'Months Old in Warehouses:'}</strong> {lang === 'hi' ? '60 से 90 दिनों तक shelf पर पड़ा रहता है।' : 'Stored on grocery shelves for 60 to 90 days.'}</div></li>
            <li><X size={18} className="icon-bad" /> <div><strong>{lang === 'hi' ? 'सख्त / रबड़ी रोटियाँ:' : 'Chewy / Hard Rotis:'}</strong> {lang === 'hi' ? 'पुराना आटा 2 घंटे में रोटी को सख्त कर देता है।' : 'Stale flour dries quickly, making rotis rubbery in 2 hours.'}</div></li>
            <li><X size={18} className="icon-bad" /> <div><strong>{lang === 'hi' ? 'रासायनिक प्रोसेसिंग:' : 'Chemical Processing:'}</strong> {lang === 'hi' ? 'अक्सर ब्लीचिंग केमिकल और shelf extenders मिलाए जाते हैं।' : 'Often treated with bleaching chemicals & shelf extenders.'}</div></li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function RotiTroubleshooter({ phone }) {
  const [activeTab, setActiveTab] = useState('hard-roti');

  const issues = {
    'hard-roti': {
      title: 'Rotis turning hard or dry after a few hours?',
      cause: 'Factory flour lacks natural wheat germ oils and absorbs less water during kneading.',
      solution: 'Knead with lukewarm water, let dough rest 15 mins, and switch to Bombay Chakki Sehore Sharbati Fine Grind.',
      tip: 'Store rotis in a cloth-lined hotbox for 12+ hours softness.'
    },
    'broken-bhakri': {
      title: 'Bhakri cracking or breaking while rolling?',
      cause: 'Coarse grains like Jowar or Ragi have zero gluten and require warm water binding.',
      solution: 'Use boiling hot water to knead Jowar/Ragi flour and press gently using palm base or butter paper.',
      tip: 'Order Solapur Moti Jowar or Mandya Ragi from Bombay Chakki for perfect binding.'
    },
    'not-puffing': {
      title: 'Rotis not puffing up fully on the tawa?',
      cause: 'Uneven rolling thickness or low initial tawa heat.',
      solution: 'Roll evenly from center to edges. Place roti on a preheated hot iron tawa, flip once, then puff over open flame.',
      tip: 'Fresh stone-ground flour has high moisture elasticity that naturally inflates rotis effortlessly.'
    }
  };

  const current = issues[activeTab];

  return (
    <section className="troubleshooter-section" data-reveal>
      <div className="section-head">
        <p className="section-kicker">Kitchen Secrets &amp; Solutions</p>
        <h2>Roti Troubleshooter Guide</h2>
        <p className="section-subtext">Common flour problems solved with simple stone-ground tips.</p>
      </div>

      <div className="troubleshooter-box">
        <div className="troubleshooter-tabs">
          <button type="button" className={`trouble-tab ${activeTab === 'hard-roti' ? 'active' : ''}`} onClick={() => setActiveTab('hard-roti')}>
            🥖 Hard / Dry Rotis
          </button>
          <button type="button" className={`trouble-tab ${activeTab === 'broken-bhakri' ? 'active' : ''}`} onClick={() => setActiveTab('broken-bhakri')}>
            🌾 Cracking Bhakri
          </button>
          <button type="button" className={`trouble-tab ${activeTab === 'not-puffing' ? 'active' : ''}`} onClick={() => setActiveTab('not-puffing')}>
            🔥 Flat / Unpuffed Roti
          </button>
        </div>

        <div className="troubleshooter-content">
          <h3>{current.title}</h3>
          <div className="trouble-row">
            <span className="trouble-label cause">Root Cause:</span>
            <p>{current.cause}</p>
          </div>
          <div className="trouble-row">
            <span className="trouble-label solution">Chakki Solution:</span>
            <p>{current.solution}</p>
          </div>
          <div className="trouble-tip-box">
            💡 <strong>Expert Tip:</strong> {current.tip}
          </div>
        </div>
      </div>
    </section>
  );
}

function FaqAccordion({ phone }) {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: 'How long does Bombay Chakki stone-ground flour stay fresh?',
      a: 'Our flour stays fresh for 45+ days when stored in an airtight container in a cool, dry place. Because we grind whole unpolished grains fresh daily, natural wheat oil and bran keep the flour aromatic and nutritious.'
    },
    {
      q: 'Which areas in Mumbai do you deliver to?',
      a: 'We offer express delivery across Mumbai including Chunabhatti, Chembur, Kurla, Sion, Dadar, Bandra, Ghatkopar, Wadala and nearby areas. Home delivery is available for orders starting at 3 kg.'
    },
    {
      q: 'Can I customize the grinding thickness for my family?',
      a: 'Yes! We offer 3 custom grinding thickness modes: Fine (Bareek for soft phulkas), Medium (Madhyam for layered parathas & puri), and Coarse (Daradara for Jowar/Ragi bhakri and bati).'
    },
    {
      q: 'Can I bring my own grain to your Chunabhatti store?',
      a: 'Absolutely! You can visit our store with your preferred grain selection and get it ground right in front of you on our stone chakki mill.'
    },
    {
      q: 'Why are rotis made from stone-ground flour softer than store packaged flour?',
      a: 'Stone grinding operates at low speed and cool temperatures (<40°C), preserving natural wheat germ oil and gluten moisture. Store packaged flour is roller-ground at high temperatures (90°C+), which strips nutrients and dries out the flour.'
    }
  ];

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqWhatsappUrl = `https://wa.me/91${phone}?text=${encodeURIComponent(
    'Hi Bombay Chakki, I have a question about fresh flour delivery and custom grinding.'
  )}`;

  return (
    <section className="faq-section" id="faq" data-reveal>
      <div className="section-head">
        <p className="section-kicker">Everything you need to know</p>
        <h2>Frequently Asked Questions</h2>
        <p className="section-subtext">Got questions about our stone grinding process or delivery? We are here to help.</p>
      </div>

      <div className="faq-list">
        {faqs.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={item.q} className={`faq-item ${isOpen ? 'is-open' : ''}`}>
              <button type="button" className="faq-question-btn" onClick={() => toggleFaq(index)} aria-expanded={isOpen}>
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

      <div className="faq-footer-cta">
        <p>Have another question?</p>
        <a href={faqWhatsappUrl} target="_blank" rel="noreferrer" className="ghost-button">
          <MessageCircle size={18} /> Ask on WhatsApp
        </a>
      </div>
    </section>
  );
}

function WhatsappWidget({ phone, logo, whatsapp }) {
  const [isOpen, setIsOpen] = useState(false);

  const quickPrompts = [
    { label: '🌾 Order Fresh Chakki Atta', text: 'Hi Bombay Chakki, I want to order 10kg fresh Chakki Atta.' },
    { label: '🪵 Custom Multigrain Blend', text: 'Hi Bombay Chakki, I would like to inquire about a custom flour blend.' },
    { label: '📍 Store Location & Hours', text: 'Hi Bombay Chakki, what are your store hours and exact location in Chunabhatti?' }
  ];

  return (
    <div className="whatsapp-widget-container">
      {isOpen && (
        <div className="whatsapp-chat-box">
          <div className="chat-box-header">
            <div className="chat-box-profile">
              <img src={logo} alt="Bombay Chakki" className="profile-img" loading="lazy" decoding="async" />
              <div className="profile-info">
                <strong>Bombay Chakki</strong>
                <span><span className="online-dot" /> Online • Studio Support</span>
              </div>
            </div>
            <button className="chat-close-btn" onClick={() => setIsOpen(false)} aria-label="Close chat">
              <X size={18} />
            </button>
          </div>

          <div className="chat-box-body">
            <div className="chat-timestamp">Today</div>
            <div className="chat-message">
              <p>Hello! Welcome to Bombay Chakki. 👋</p>
              <p>Looking for fresh stone-ground flour in Mumbai? Tap a quick option below to chat with us directly on WhatsApp:</p>
            </div>

            <div className="chat-quick-actions">
              {quickPrompts.map((item) => (
                <a
                  key={item.label}
                  href={`https://wa.me/91${phone}?text=${encodeURIComponent(item.text)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="quick-action-chip"
                >
                  {item.label} <ArrowUpRight size={14} />
                </a>
              ))}
            </div>
          </div>

          <div className="chat-box-footer">
            <a href={whatsapp} target="_blank" rel="noreferrer" className="start-chat-btn">
              <MessageCircle size={18} /> Start WhatsApp Chat
            </a>
          </div>
        </div>
      )}

      <button
        className={`floating-whatsapp-widget ${isOpen ? 'is-active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open WhatsApp Chat"
      >
        <div className="widget-badge-wrapper">
          <MessageCircle size={24} />
          {!isOpen && <span className="unread-badge">1</span>}
        </div>
        <span className="widget-text">{isOpen ? 'Close' : 'Chat with Us'}</span>
      </button>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
