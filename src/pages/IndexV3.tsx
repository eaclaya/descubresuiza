import React, { useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import Footer from "@/components/Footer";
import { useTourData } from "./tours/hooks/useToursData";
import { MapPin, Clock, ArrowRight } from "lucide-react";

// Dynamic SVG curve generator for N tours
const generateRoutePath = (count: number) => {
  if (count <= 0) {
    return {
      viewBox: "0 0 100 400",
      d: "M 50 0 C 50 20, 78 30, 78 50 C 78 72, 22 80, 22 100 C 22 122, 76 128, 76 150 C 76 172, 24 180, 24 200 C 24 222, 78 228, 78 250 C 78 272, 22 280, 22 300 C 22 322, 74 330, 74 350 C 74 372, 50 385, 50 400"
    };
  }

  const totalHeight = count * 100;
  let d = "M 50 0";
  let currentX = 50;

  for (let i = 0; i < count; i++) {
    const yStart = i * 100;
    const yMid = i * 100 + 50;
    const yEnd = (i + 1) * 100;

    const isEven = i % 2 === 0;
    const xMid = isEven ? 76 : 24;
    const isLast = i === count - 1;
    const xEnd = isLast ? 50 : (isEven ? 22 : 78);

    // Curve to midpoint
    d += ` C ${currentX} ${yStart + 20}, ${xMid} ${yMid - 20}, ${xMid} ${yMid}`;
    // Curve to endpoint
    d += ` C ${xMid} ${yMid + 20}, ${xEnd} ${yEnd - 20}, ${xEnd} ${yEnd}`;

    currentX = xEnd;
  }

  return {
    viewBox: `0 0 100 ${totalHeight}`,
    d
  };
};

const IndexV3: React.FC = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;
  const { tours, loading } = useTourData();

  const isEn = currentLang === "en";
  const displayTours = tours;
  const pathConfig = generateRoutePath(displayTours.length);

  // Refs for scroll journey SVG path calculation
  const journeyRef = useRef<HTMLDivElement>(null);
  const baseRef = useRef<SVGPathElement>(null);
  const progressRef = useRef<SVGPathElement>(null);
  const vehicleRef = useRef<SVGSVGElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const sectionsRef = useRef<(HTMLDivElement | null)[]>([]);
  const markersRef = useRef<(HTMLDivElement | null)[]>([]);

  const scrollToFirstSection = () => {
    journeyRef.current?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "start",
    });
  };

  // Helper: translation fallback
  const tWithFallback = (key: string, fallback?: string) => {
    const translation = t(key, { defaultValue: fallback || "" });
    return translation && translation !== key ? translation : fallback || "";
  };

  useEffect(() => {
    const journey = journeyRef.current;
    const base = baseRef.current;
    const progress = progressRef.current;
    const vehicle = vehicleRef.current;
    const svg = svgRef.current;
    if (!journey || !base || !progress || !vehicle || !svg || loading || displayTours.length === 0) return;

    sectionsRef.current = sectionsRef.current.slice(0, displayTours.length);
    markersRef.current = markersRef.current.slice(0, displayTours.length);

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const totalLen = base.getTotalLength();

    // Traveled road path dasharray init
    progress.style.strokeDasharray = `${totalLen}`;
    progress.style.strokeDashoffset = `${totalLen}`;

    // SVG viewBox to screen coords scaling
    function toScreen(pt: DOMPoint) {
      const vb = svg.viewBox.baseVal;
      return {
        x: (pt.x / vb.width) * journey.offsetWidth,
        y: (pt.y / vb.height) * journey.offsetHeight,
      };
    }

    // Binary search to find path length mapping to screen Y coord
    function lengthAtScreenY(targetY: number) {
      let lo = 0, hi = totalLen;
      for (let i = 0; i < 24; i++) {
        const mid = (lo + hi) / 2;
        const pt = base.getPointAtLength(mid);
        toScreen(pt).y < targetY ? (lo = mid) : (hi = mid);
      }
      return (lo + hi) / 2;
    }

    // Position stop markers along the curved path based on section offsetTop
    function placeMarkers() {
      sectionsRef.current.forEach((sec, i) => {
        const marker = markersRef.current[i];
        if (!sec || !marker) return;
        const centerY = sec.offsetTop + sec.offsetHeight / 2;
        const pt = base.getPointAtLength(lengthAtScreenY(centerY));
        const p = toScreen(pt);
        marker.style.left = `${p.x}px`;
        marker.style.top = `${p.y}px`;
      });
    }

    let ticking = false;

    // Update vehicle position, rotation, and route coloring on scroll
    function update() {
      ticking = false;
      const rect = journey.getBoundingClientRect();
      const viewportAnchor = window.innerHeight * 0.5; // vehicle follows viewport center
      const raw = (viewportAnchor - rect.top) / rect.height;
      const tPercent = Math.min(1, Math.max(0, raw));

      const len = lengthAtScreenY(tPercent * journey.offsetHeight);
      const p = toScreen(base.getPointAtLength(len));
      const p2 = toScreen(base.getPointAtLength(Math.min(totalLen, len + 1)));
      const angle = Math.atan2(p2.y - p.y, p2.x - p.x) * (180 / Math.PI);

      // Prevent driving upside down by mirroring scale
      const flip = angle > 90 || angle < -90 ? " scaleX(-1)" : "";
      const drawAngle = flip ? angle + 180 : angle;

      vehicle.style.transform = `translate(${p.x}px, ${p.y}px) rotate(${drawAngle}deg)${flip}`;
      progress.style.strokeDashoffset = `${totalLen - len}`;
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }

    // Delay slightly to ensure browser has completed layout reflow
    const timer = setTimeout(() => {
      placeMarkers();
      if (reduceMotion) {
        vehicle.style.opacity = "0";
        progress.style.strokeDashoffset = "0";
      } else {
        window.addEventListener("scroll", onScroll, { passive: true });
        update();
      }
    }, 150);

    const handleResize = () => {
      placeMarkers();
      if (!reduceMotion) update();
    };

    window.addEventListener("resize", handleResize);

    // IntersectionObserver to add highlight active states
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            sectionsRef.current.forEach((s, idx) => {
              if (!s) return;
              const on = s === e.target;
              s.classList.toggle("active", on);
              const marker = markersRef.current[idx];
              if (marker) marker.classList.toggle("active", on);
              if (on && s.dataset.wash) {
                s.style.setProperty("--wash", s.dataset.wash);
              }
            });
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 }
    );

    sectionsRef.current.forEach((s) => {
      if (s) io.observe(s);
    });

    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", handleResize);
      io.disconnect();
    };
  }, [loading, tours]);

  return (
    <>
      <Helmet>
        <title>{isEn ? "Descubre Suiza — Interactive Swiss Scroll Journey" : "Descubre Suiza — Viaje Interactivo por Suiza"}</title>
        <meta name="description" content="Descubre Suiza con nuestra ruta interactiva guiada. Sigue el camino y viaja de destino en destino." />
      </Helmet>

      {/* Inject custom variables & interactive styles */}
      <style dangerouslySetInnerHTML={{ __html: `
        html, body, button, a, [role="button"], input, select, textarea {
          cursor: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'><rect width='24' height='24' fill='%23dc2626' rx='4'/><path d='M10 5h4v14h-4zm-5 5h14v4H5z' fill='%23ffffff'/></svg>") 12 12, auto !important;
        }

        :root {
          --ink: #171717;
          --paper: #fbfbfb;
          --route: #e5e5e5;
          --route-done: #dc2626;
          --accent: #dc2626;
          --sea: #dc2626;
          --card: #ffffff;
          --shadow: 0 30px 60px -25px rgba(23, 23, 23, .08);
        }

        .eyebrow-v3 {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 11px;
          letter-spacing: .22em;
          text-transform: uppercase;
          color: var(--sea);
          font-weight: 700;
        }

        .hero-v3 {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          position: relative;
          background-image: url('/hero-v3-custom.jpg');
          background-size: cover;
          background-position: center;
        }

        .journey { position: relative; background: var(--paper); }

        .route-svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 0;
        }
        .route-base {
          fill: none;
          stroke: var(--route);
          stroke-width: 3;
          stroke-dasharray: 2 16;
          stroke-linecap: round;
          vector-effect: non-scaling-stroke;
        }
        .route-progress {
          fill: none;
          stroke: var(--route-done);
          stroke-width: 4;
          stroke-linecap: round;
          vector-effect: non-scaling-stroke;
          filter: drop-shadow(0 2px 4px rgba(220,38,38,.3));
        }

        .vehicle {
          position: absolute;
          top: 0;
          left: 0;
          width: 70px;
          height: 40px;
          margin: -20px 0 0 -35px;
          z-index: 10;
          will-change: transform;
          transition: opacity .3s;
          pointer-events: none;
        }
        .vehicle .wheel {
          animation: roll-v3 1.2s linear infinite;
          transform-origin: center;
          transform-box: fill-box;
        }
        @keyframes roll-v3 {
          to { transform: rotate(360deg); }
        }

        .stop-marker {
          position: absolute;
          z-index: 5;
          width: 16px;
          height: 16px;
          margin: -8px 0 0 -8px;
          border-radius: 50%;
          background: var(--paper);
          border: 3px solid var(--route);
          transition: border-color .4s, background .4s, transform .4s, box-shadow .4s;
          pointer-events: none;
        }
        .stop-marker.active {
          border-color: var(--route-done);
          background: var(--route-done);
          transform: scale(1.4);
          box-shadow: 0 0 0 8px rgba(220,38,38,.15);
        }

        .destination {
          position: relative;
          z-index: 2;
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding: 10vh 8vw;
        }

        .dest-card {
          width: min(530px, 86vw);
          background: var(--card);
          border-radius: 28px;
          overflow: hidden;
          box-shadow: var(--shadow);
          opacity: .4;
          transform: translateY(40px) scale(.96);
          filter: saturate(.5);
          transition: opacity .7s cubic-bezier(0.16, 1, 0.3, 1),
                      transform .7s cubic-bezier(0.16, 1, 0.3, 1),
                      filter .7s ease,
                      box-shadow .3s ease;
          display: block;
          text-decoration: none !important;
          color: inherit !important;
          cursor: pointer;
        }
        .dest-card:hover {
          box-shadow: 0 20px 40px -15px rgba(0, 0, 0, 0.15);
        }
        .destination.active .dest-card {
          opacity: 1;
          transform: translateY(0) scale(1);
          filter: saturate(1);
        }

        .dest-bg-grid {
          opacity: 0;
          transform: translateY(30px) scale(0.96);
          transition: opacity 1s cubic-bezier(0.16, 1, 0.3, 1),
                      transform 1.1s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .destination.active .dest-bg-grid {
          opacity: 1;
          transform: translateY(0) scale(1);
        }
        .dest-bg-grid img {
          opacity: 0.65;
          position: relative;
          transition: opacity .4s ease, transform .4s ease, box-shadow .4s ease, filter .4s ease;
          pointer-events: auto;
        }
        .dest-bg-grid img:hover {
          opacity: 1;
          transform: scale(1.06) rotate(1deg);
          z-index: 10;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.35) !important;
          filter: saturate(1.15) brightness(1.05);
        }
        .dest-bg-grid img:nth-child(even):hover {
          transform: scale(1.06) rotate(-1deg);
        }

        .dest-photo {
          height: 280px;
          background-size: 140%;
          background-position: center;
          transition: background-size 1.2s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .destination.active .dest-photo { background-size: 110%; }

        .dest-body { padding: 32px 36px 36px; }
        .dest-body h2 {
          font-size: 28px;
          margin: 8px 0 14px;
          font-weight: 300;
          letter-spacing: -0.01em;
          color: var(--ink);
        }
        .dest-body p {
          line-height: 1.6;
          color: #666;
          font-size: 14px;
          font-weight: 300;
        }
        
        .dest-meta-list {
          margin-top: 20px;
          padding-top: 20px;
          border-top: 1px solid #f0f0f0;
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 12px;
          font-weight: 500;
          color: #888;
        }

        .destination::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: -1;
          background: var(--wash, transparent);
          opacity: 0;
          transition: opacity .8s ease;
        }
        .destination.active::before { opacity: 1; }

        .cta-v3 {
          min-height: 55vh;
          display: grid;
          place-content: center;
          text-align: center;
          background: #111;
          color: #fff;
          padding: 80px 24px;
        }
        .cta-v3 h2 {
          font-size: clamp(28px, 4.5vw, 48px);
          font-weight: 300;
          letter-spacing: -0.02em;
          line-height: 1.2;
        }
        .cta-v3 h2 em {
          font-style: italic;
          color: #dc2626;
        }
        
        .cta-btn-v3 {
          margin-top: 32px;
          padding: 16px 40px;
          border-radius: 999px;
          background: #dc2626;
          color: #fff;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 13px;
          font-weight: 600;
          letter-spacing: .08em;
          text-transform: uppercase;
          cursor: pointer;
          transition: background .3s, transform .2s;
        }
        .cta-btn-v3:hover {
          background: #b91c1c;
          transform: scale(1.03);
        }

        @media (max-width: 768px) {
          .destination { justify-content: center !important; padding: 8vh 4vw; }
          .vehicle { width: 56px; height: 32px; margin: -16px 0 0 -28px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .vehicle, .hero-v3 .scroll-hint { animation: none; }
          .dest-card { opacity: 1; transform: none; filter: none; transition: none; }
          .dest-photo { transition: none; }
        }
      ` }} />

      <div className="min-h-screen bg-[#fbfbfb] flex flex-col antialiased">

        {/* Hero Section */}
        <header className="hero-v3 pt-24 flex items-center justify-center">
          <div className="bg-red-600/90 backdrop-blur-md rounded-[32px] max-w-2xl px-8 py-10 md:px-12 md:py-14 shadow-2xl relative border border-white/20 text-center mx-4 select-none">
            {/* Swiss Flag Cross at the top */}
            <div className="flex justify-center mb-6">
              <div className="w-10 h-10 border-2 border-white rounded-lg flex items-center justify-center bg-white/10">
                <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <rect x="10" y="4" width="4" height="16" rx="1"/>
                  <rect x="4" y="10" width="16" height="4" rx="1"/>
                </svg>
              </div>
            </div>

            <span className="text-[10px] font-semibold tracking-[0.25em] uppercase text-white/90 block mb-3 font-sans">
              Descubre Suiza
            </span>
            <h1 className="text-3xl md:text-5xl font-light text-white tracking-tight leading-tight font-sans">
              {isEn ? (
                <>Private tours and custom<br />trips in <em>Switzerland.</em></>
              ) : (
                <>Tours privados y viajes<br />personalizados en <em>Suiza.</em></>
              )}
            </h1>
            <p className="text-white/90 text-sm md:text-base font-light leading-relaxed mt-4 max-w-md mx-auto font-sans">
              {isEn 
                ? "Local guides in Spanish and English." 
                : "Guías locales en español e inglés."}
            </p>
            <button
              type="button"
              onClick={scrollToFirstSection}
              className="text-white/70 hover:text-white text-[10px] tracking-[0.2em] font-bold uppercase mt-8 animate-bounce font-sans transition-colors cursor-pointer"
              aria-label={isEn ? "Scroll to the first section" : "Ir a la primera sección"}
            >
              ▼ {isEn ? "scroll down" : "deslizar"}
            </button>
          </div>
        </header>

        {/* Scroll Journey Main Element */}
        <main className="journey" id="journey" ref={journeyRef}>
          {/* Curved road SVG */}
          <svg className="route-svg" viewBox={pathConfig.viewBox} preserveAspectRatio="none" aria-hidden="true" ref={svgRef}>
            <path className="route-base" id="routeBase" ref={baseRef} d={pathConfig.d} />
            <path className="route-progress" id="routeProgress" ref={progressRef} d={pathConfig.d} />
          </svg>

          {/* Swiss Train Locomotive */}
          <svg className="vehicle" id="vehicle" viewBox="0 0 74 44" aria-hidden="true" ref={vehicleRef}>
            {/* Pantograph */}
            <path d="M 22 8 L 28 2 L 36 2 L 30 8" fill="none" stroke="#4b5563" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="28" y1="2" x2="36" y2="8" stroke="#4b5563" strokeWidth="1" />
            
            {/* Main Locomotive Body */}
            <rect x="4" y="8" width="66" height="24" rx="6" fill="#dc2626"/>
            
            {/* Front Windshield (Train driving right) */}
            <path d="M 56 10 L 68 14 L 68 24 L 56 24 Z" fill="#111827"/>
            <rect x="58" y="12" width="4" height="10" fill="#e5e7eb" opacity="0.15" />
            
            {/* Side Windows */}
            <rect x="38" y="12" width="12" height="8" rx="1.5" fill="#111827"/>
            <rect x="22" y="12" width="12" height="8" rx="1.5" fill="#111827"/>
            
            {/* Swiss Cross Logo on the Side */}
            <rect x="8" y="12" width="10" height="10" rx="2" fill="#b91c1c"/>
            <rect x="12" y="13" width="2" height="8" fill="#ffffff"/>
            <rect x="9" y="16" width="8" height="2" fill="#ffffff"/>
            
            {/* Bottom White/Silver Accent Stripe */}
            <rect x="4" y="26" width="66" height="3" fill="#ffffff" opacity="0.9"/>
            
            {/* Front Headlights */}
            <circle cx="67" cy="23" r="2" fill="#fef08a"/>
            <circle cx="65" cy="28" r="1.5" fill="#fef08a"/>
            
            {/* Undercarriage Bogie */}
            <rect x="8" y="32" width="58" height="3" fill="#374151"/>
            
            {/* Train Wheels */}
            <g className="wheel">
              <circle cx="16" cy="35" r="5" fill="#1f2937"/>
              <circle cx="16" cy="35" r="2" fill="#d1d5db"/>
            </g>
            <g className="wheel">
              <circle cx="28" cy="35" r="5" fill="#1f2937"/>
              <circle cx="28" cy="35" r="2" fill="#d1d5db"/>
            </g>
            <g className="wheel">
              <circle cx="46" cy="35" r="5" fill="#1f2937"/>
              <circle cx="46" cy="35" r="2" fill="#d1d5db"/>
            </g>
            <g className="wheel">
              <circle cx="58" cy="35" r="5" fill="#1f2937"/>
              <circle cx="58" cy="35" r="2" fill="#d1d5db"/>
            </g>
          </svg>

          {/* Create stop markers dynamically */}
          {!loading && displayTours.map((_, idx) => (
            <div 
              key={idx} 
              className="stop-marker" 
              ref={(el) => { markersRef.current[idx] = el; }} 
            />
          ))}

          {/* Sections list mapping */}
          {loading ? (
            <div className="flex items-center justify-center min-h-screen">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
            </div>
          ) : (
            displayTours.map((tour, idx) => {
              const excerpt = tour.description 
                ? (tour.description.length > 150 ? tour.description.substring(0, 150) + "..." : tour.description)
                : "";

              // Color tints for background wash effect on highlight
              const washes = [
                "linear-gradient(180deg, rgba(220,38,38,.06), rgba(220,38,38,.01))",
                "linear-gradient(180deg, rgba(79,70,229,.06), rgba(79,70,229,.01))",
                "linear-gradient(180deg, rgba(16,185,129,.06), rgba(16,185,129,.01))",
                "linear-gradient(180deg, rgba(245,158,11,.06), rgba(245,158,11,.01))",
              ];

              const gridImages = [...(tour.images || [])];
              while (gridImages.length < 4) {
                gridImages.push(tour.image_url || "/placeholder.svg");
              }
              const isEven = idx % 2 === 0;

              return (
                <section 
                  key={tour.id}
                  className={`destination ${isEven ? "justify-start" : "justify-end"}`} 
                  data-wash={washes[idx % washes.length]}
                  ref={(el) => { sectionsRef.current[idx] = el; }}
                >
                  {/* Background Image Grid */}
                  <div className={`dest-bg-grid absolute top-[12%] bottom-[12%] w-[38%] hidden xl:grid grid-cols-2 gap-4 pointer-events-none z-0 ${
                    isEven ? "right-[6%]" : "left-[6%]"
                  }`}>
                    <div className="space-y-4">
                      <img src={gridImages[0]} alt="" className="aspect-[3/4] w-full object-cover rounded-3xl shadow-lg border border-neutral-200/50" />
                      <img src={gridImages[1]} alt="" className="aspect-square w-full object-cover rounded-3xl shadow-lg border border-neutral-200/50" />
                    </div>
                    <div className="space-y-4 pt-12">
                      <img src={gridImages[2]} alt="" className="aspect-square w-full object-cover rounded-3xl shadow-lg border border-neutral-200/50" />
                      <img src={gridImages[3]} alt="" className="aspect-[3/4] w-full object-cover rounded-3xl shadow-lg border border-neutral-200/50" />
                    </div>
                  </div>
                  <Link to={`/tours/${tour.id}`} className="dest-card group relative z-10">
                    <div 
                      className="dest-photo" 
                      style={{ backgroundImage: `url(${tour.image_url})` }}
                    />
                    <div className="dest-body">
                      <span className="eyebrow-v3">
                        {isEn ? `STOP 0${idx + 1}` : `PARADA 0${idx + 1}`} · {tWithFallback(`tours.${tour.id}.location`, tour.location || "Suiza")}
                      </span>
                      <h2>{tWithFallback(`tours.${tour.id}`, tour.title)}</h2>
                      <p>{excerpt}</p>
                      
                      <div className="dest-meta-list">
                        <div className="flex items-center">
                          <Clock className="w-3.5 h-3.5 mr-1 text-red-500" />
                          <span>{tWithFallback(`tours.${tour.id}.duration`, tour.duration)}</span>
                        </div>
                      </div>

                      <div className="mt-6">
                        <div className="inline-flex items-center text-xs font-semibold tracking-wider text-red-600 transition-colors uppercase group-hover:text-red-700">
                          {isEn ? "Explore Experience" : "Explorar Experiencia"}
                          <ArrowRight className="w-4 h-4 ml-1.5 transition-transform group-hover:translate-x-1" />
                        </div>
                      </div>
                    </div>
                  </Link>
                </section>
              );
            })
          )}
        </main>

        {/* Footer Call To Action */}
        <footer className="cta-v3">
          <div>
            <span className="eyebrow-v3" style={{ color: "#ef4444" }}>
              {isEn ? "END OF THE ROAD" : "FIN DE LA RUTA"}
            </span>
            <h2 className="mt-4">
              {isEn ? (
                <>Have anything specific in mind? <em>Let's talk</em></>
              ) : (
                <>¿Tienes algo específico en mente? <em>Hablemos</em></>
              )}
            </h2>
            <a href="https://wa.me/41782469559" target="_blank" rel="noopener noreferrer">
              <button className="cta-btn-v3">
                {tWithFallback("chatNow", "Chat Now")}
              </button>
            </a>
          </div>
        </footer>

        <Footer />
      </div>
    </>
  );
};

export default IndexV3;
