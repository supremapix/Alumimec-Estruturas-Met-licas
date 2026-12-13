import React, { useCallback, useEffect, useRef, useState } from "react";
import ContactActions from "./ContactActions";
import "./AlumimecHomeHero.css";

const slides = [
  {
    title: "Galpões industriais",
    description: "Estruturas de aço para produção, armazenagem e logística, definidas pela operação da sua empresa.",
    image: "/assets/alumimec-hero/galpao-fachada.webp",
    alt: "Fachada ilustrativa de um galpão de aço com marquise e área de recebimento",
    href: "/servicos/galpoes-industriais",
  },
  {
    title: "Coberturas metálicas",
    description: "Projeto de cobertura conforme o uso do espaço, o escoamento da água e as condições de acesso.",
    image: "/assets/alumimec-hero/galpao-cobertura.webp",
    alt: "Interior ilustrativo de um galpão com vãos amplos e treliças de aço sob a cobertura",
    href: "/servicos/coberturas-metalicas",
  },
  {
    title: "Mezaninos e escadas",
    description: "Aproveite a altura disponível com soluções definidas conforme o uso, a circulação e os apoios.",
    image: "/assets/alumimec-hero/mezanino.webp",
    alt: "Ambiente comercial ilustrativo com mezanino em aço e escada metálica com guarda-corpo",
    href: "/servicos/mezaninos-metalicos",
  },
  {
    title: "Estruturas residenciais",
    description: "Garagens, pérgolas e áreas cobertas que consideram o espaço e a arquitetura da casa.",
    image: "/assets/alumimec-hero/cobertura-residencial.webp",
    alt: "Garagem residencial ilustrativa com cobertura de aço grafite sobre pátio pavimentado",
    href: "/servicos/estruturas-residenciais",
  },
  {
    title: "Portões industriais",
    description: "Controle de acesso com abertura e apoios compatíveis com o fluxo de veículos do local.",
    image: "/assets/alumimec-hero/portao-industrial.webp",
    alt: "Acesso industrial ilustrativo com portão deslizante de aço e cobertura metálica",
    href: "/servicos/portoes-industriais",
  },
] as const;

const ROTATION_MS = 6800;
const pad = (value: number) => String(value).padStart(2, "0");
type PauseReason = "focus" | "pointer";

export default function AlumimecHomeHero() {
  const media = useRef<HTMLElement>(null);
  const shown = useRef(0);
  const requested = useRef(0);
  const requestToken = useRef(0);
  const caches = useRef(new Map<string, Promise<boolean>>());
  const [index, setIndex] = useState(0);
  const [manuallyPaused, setManuallyPaused] = useState(false);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [visible, setVisible] = useState(false);
  const [documentVisible, setDocumentVisible] = useState(true);
  const [pauseReasons, setPauseReasons] = useState<PauseReason[]>([]);
  const [loading, setLoading] = useState(false);
  const [fallback, setFallback] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const readMotion = () => setMotionAllowed(!query.matches);
    const readVisibility = () => setDocumentVisible(!document.hidden);
    readMotion();
    readVisibility();
    query.addEventListener("change", readMotion);
    document.addEventListener("visibilitychange", readVisibility);
    let observer: IntersectionObserver | undefined;
    if ("IntersectionObserver" in window && media.current) {
      observer = new IntersectionObserver(([entry]) => {
        setVisible(entry.isIntersecting);
      }, { threshold: 0.1 });
      observer.observe(media.current);
    } else {
      setVisible(true);
    }
    return () => {
      query.removeEventListener("change", readMotion);
      document.removeEventListener("visibilitychange", readVisibility);
      observer?.disconnect();
      requestToken.current += 1;
    };
  }, []);

  const load = useCallback((src: string) => {
    const cached = caches.current.get(src);
    if (cached) return cached;
    const job = new Promise<boolean>((resolve) => {
      const picture = new Image();
      picture.onload = async () => {
        try { await picture.decode(); } catch { /* A loaded raster can still be rendered. */ }
        resolve(picture.naturalWidth > 0);
      };
      picture.onerror = () => resolve(false);
      picture.src = src;
    }).then((ok) => {
      if (!ok) caches.current.delete(src);
      return ok;
    });
    caches.current.set(src, job);
    return job;
  }, []);

  const show = useCallback(async (requestedIndex: number, announce: boolean) => {
    const next = (requestedIndex + slides.length) % slides.length;
    const token = ++requestToken.current;
    requested.current = next;
    setLoading(true);
    const available = await load(slides[next].image);
    if (token !== requestToken.current) return;
    setLoading(false);
    if (!available) {
      requested.current = shown.current;
      setManuallyPaused(true);
      if (announce) setStatus("A imagem não carregou. Tente novamente.");
      return;
    }
    shown.current = next;
    setFallback(false);
    setIndex(next);
    if (announce) setStatus(`Imagem ${next + 1} de ${slides.length}: ${slides[next].title}`);
  }, [load]);

  const rotating = motionAllowed && visible && documentVisible && !manuallyPaused &&
    pauseReasons.length === 0 && !loading && !fallback;

  useEffect(() => {
    if (!rotating) return;
    const next = (index + 1) % slides.length;
    const preload = window.setTimeout(() => void load(slides[next].image), 1600);
    const timer = window.setTimeout(() => void show(next, false), ROTATION_MS);
    return () => { window.clearTimeout(preload); window.clearTimeout(timer); };
  }, [index, load, rotating, show]);

  function setReason(reason: PauseReason, pause: boolean) {
    setPauseReasons((old) => {
      if (pause) return old.includes(reason) ? old : [...old, reason];
      return old.filter((item) => item !== reason);
    });
  }
  function step(direction: number) {
    setManuallyPaused(true);
    void show(requested.current + direction, true);
  }
  const slide = slides[index];

  return (
    <section
      className="al-home-hero"
      id="inicio"
      aria-labelledby="al-hero-title"
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setReason("pointer", true); }}
      onPointerLeave={() => setReason("pointer", false)}
      onFocusCapture={(event) => {
        if (!(event.target instanceof HTMLElement) || !event.target.closest("[data-al-rotation]"))
          setReason("focus", true);
      }}
      onBlurCapture={(event) => {
        if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget))
          setReason("focus", false);
      }}
    >
      <div className="wrap">
        <figure className="al-hero-gallery" ref={media}>
          <div className="al-hero-photo" id="al-hero-media">
            <img
              key={fallback ? "catalogo" : slide.image}
              src={fallback ? "/galpoes-metalicos-pre-fabricados-hero-imagem.jpg" : slide.image}
              alt={fallback ? "Estrutura de galpão metálico do catálogo da Alumimec" : slide.alt}
              width={fallback ? 1200 : 1440}
              height={fallback ? 800 : 960}
              fetchPriority={index === 0 ? "high" : "auto"}
              onError={() => { if (!fallback) setFallback(true); }}
            />
          </div>
          <figcaption>{fallback ? "Imagem do acervo Alumimec" : "Imagens ilustrativas"}</figcaption>
        </figure>

        <div className="al-hero-lower">
          <div className="al-hero-intro">
            <p className="eyebrow">ALUMIMEC / ESTRUTURAS METÁLICAS</p>
            <h1 id="al-hero-title">Coberturas metálicas e galpões em aço <em>em Curitiba e região.</em></h1>
            <p>Galpões, coberturas e soluções em aço para projetos industriais, comerciais e residenciais em Curitiba e região.</p>
            <ContactActions />
            <a className="text-link" href="#servicos">Encontre a solução para sua obra ↓</a>
            <nav className="al-hero-process" aria-label="Etapas do projeto">
              <a href="#processo">01 / Projeto</a>
              <a href="#processo">02 / Fabricação</a>
              <a href="#processo">03 / Montagem</a>
            </nav>
          </div>

          <div className="al-hero-feature" aria-label="Soluções em destaque">
            <div className="al-hero-feature-top">
              <span>Soluções em destaque</span>
              <span aria-hidden="true">{pad(index + 1)} / {pad(slides.length)}</span>
            </div>
            <a className="al-hero-feature-link" id="al-hero-panel" href={slide.href} key={slide.href}>
              <strong>{slide.title}</strong>
              <span>{slide.description}</span>
              <b>Conhecer a solução <span aria-hidden="true">↗</span></b>
            </a>
            <div className="al-hero-controls" role="group" aria-label="Controles das imagens">
              <button type="button" aria-label="Imagem anterior" aria-controls="al-hero-media al-hero-panel" onClick={() => step(-1)}>←</button>
              {motionAllowed && (
                <button type="button" data-al-rotation aria-controls="al-hero-media al-hero-panel" onClick={() => {
                  if (manuallyPaused) setReason("focus", false);
                  setManuallyPaused(!manuallyPaused);
                }}>
                  {manuallyPaused ? "Reproduzir" : "Pausar"}
                </button>
              )}
              <button type="button" aria-label="Próxima imagem" aria-controls="al-hero-media al-hero-panel" onClick={() => step(1)}>→</button>
            </div>
            <div className="al-hero-progress" aria-hidden="true">
              {rotating && <i key={index} />}
            </div>
            <span className="al-hero-sr" role="status">{status}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
