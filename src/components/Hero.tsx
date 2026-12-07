import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Link } from "@tanstack/react-router";

import heroImage from "@/assets/hero.jpg";
import heroVideo1 from "@/assets/homepage/14771138_1920_1080_24fps.mp4";
import heroVideo2 from "@/assets/homepage/42701-432087143_medium.mp4";
import heroVideo3 from "@/assets/homepage/8598739-uhd_3840_2160_30fps.mp4";
import heroVideo4 from "@/assets/homepage/9370020-uhd_3840_2160_30fps.mp4";
import { cn } from "@/lib/utils";

interface HeroSlide {
  id: string;
  src: string;
  label: string;
}

const HERO_SLIDES: readonly HeroSlide[] = [
  {
    id: "reel-01",
    src: heroVideo1,
    label: "Engineering Showcase 01",
  },
  {
    id: "reel-02",
    src: heroVideo2,
    label: "Engineering Showcase 02",
  },
  {
    id: "reel-03",
    src: heroVideo3,
    label: "Engineering Showcase 03",
  },
  {
    id: "reel-04",
    src: heroVideo4,
    label: "Engineering Showcase 04",
  },
] as const;

const SLIDE_INTERVAL_MS = 7000;

export function Hero() {
  const heroRef = useRef<HTMLElement | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(heroRef, { amount: 0.15 });

  const [activeIndex, setActiveIndex] = useState(0);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    duration: prefersReducedMotion ? 0 : 38,
    watchDrag: (_api, evt) => {
      const target = evt.target instanceof Element ? evt.target : null;
      return !target?.closest("a, button");
    },
  });

  // Smooth scroll-linked parallax and depth fade
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.35,
  });

  const videoParallaxY = useTransform(smoothProgress, [0, 1], ["-5%", "8%"]);
  const videoParallaxScale = useTransform(smoothProgress, [0, 1], [1.02, 1.12]);
  const scrimOpacity = useTransform(smoothProgress, [0, 1], [0.1, 0.65]);
  const contentParallaxY = useTransform(smoothProgress, [0, 1], [0, -52]);
  const contentOpacity = useTransform(smoothProgress, [0, 0.85], [1, 0]);

  const syncSelectedIndex = useCallback(() => {
    if (!emblaApi) return;
    setActiveIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    syncSelectedIndex();
    emblaApi.on("select", syncSelectedIndex);
    emblaApi.on("reInit", syncSelectedIndex);
    return () => {
      emblaApi.off("select", syncSelectedIndex);
      emblaApi.off("reInit", syncSelectedIndex);
    };
  }, [emblaApi, syncSelectedIndex]);

  // Keep the active video playing smoothly while pausing off-screen ones after slide settle
  useEffect(() => {
    const activeVideo = videoRefs.current[activeIndex];
    if (activeVideo) {
      if (activeVideo.readyState >= 2 && activeVideo.currentTime > 0.5) {
        try {
          activeVideo.currentTime = 0;
        } catch {
          // Ignore seek errors on unbuffered fragmented streams
        }
      }
      if (isInView) {
        activeVideo.play().catch(() => {});
      } else {
        activeVideo.pause();
      }
    }

    const pauseOthersTimer = window.setTimeout(() => {
      videoRefs.current.forEach((video, idx) => {
        if (!video) return;
        if (idx !== activeIndex) {
          video.pause();
        }
      });
    }, 850);

    return () => {
      window.clearTimeout(pauseOthersTimer);
    };
  }, [activeIndex, isInView]);

  // Auto-advance video slides unless out of view or reduced motion is requested
  useEffect(() => {
    if (!emblaApi || !isInView || prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      if (!document.hidden) {
        emblaApi.scrollNext();
      }
    }, SLIDE_INTERVAL_MS);

    return () => {
      window.clearInterval(timer);
    };
  }, [emblaApi, isInView, prefersReducedMotion, activeIndex]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLElement>) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        emblaApi?.scrollPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        emblaApi?.scrollNext();
      }
    },
    [emblaApi],
  );

  const totalSlides = HERO_SLIDES.length;

  return (
    <section
      ref={heroRef}
      id="home"
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      aria-roledescription="carousel"
      aria-label="JMV Infra hero video showcase"
      className="relative isolate flex min-h-[76vh] lg:min-h-[82vh] items-center overflow-hidden bg-[#241C16] outline-none"
    >
      {/* Scroll-Driven Parallax Video Carousel Stage */}
      <motion.div
        style={prefersReducedMotion ? {} : { y: videoParallaxY, scale: videoParallaxScale }}
        className="absolute -inset-y-[10%] inset-x-0 -z-20 will-change-transform"
      >
        <div
          ref={emblaRef}
          className="h-full w-full overflow-hidden cursor-grab active:cursor-grabbing"
        >
          <div className="flex h-full w-full">
            {HERO_SLIDES.map((slide, index) => {
              const isActive = index === activeIndex;
              const prevIdx = (activeIndex - 1 + totalSlides) % totalSlides;
              const nextIdx = (activeIndex + 1) % totalSlides;
              const shouldPreload = index === activeIndex || index === prevIdx || index === nextIdx;

              return (
                <div
                  key={slide.id}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${slide.label} (${index + 1} of ${totalSlides})`}
                  className="relative h-full min-w-0 shrink-0 grow-0 basis-full overflow-hidden bg-[#17120E]"
                >
                  <video
                    ref={(el) => {
                      videoRefs.current[index] = el;
                    }}
                    src={slide.src}
                    poster={index === 0 ? heroImage : undefined}
                    autoPlay={index === 0 && !prefersReducedMotion}
                    muted
                    loop
                    playsInline
                    preload={shouldPreload ? "auto" : "metadata"}
                    className={cn(
                      "h-full w-full object-cover object-center transition-transform duration-1000 ease-out will-change-transform",
                      isActive ? "scale-100" : "scale-[1.06]",
                    )}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Directional Readability Gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#17120E]/90 via-[#1F1713]/68 to-[#241C16]/30"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[#17120E]/90 via-transparent to-[#17120E]/45"
      />

      {/* Scroll-Triggered Scrim Deepening */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? {} : { opacity: scrimOpacity }}
        className="pointer-events-none absolute inset-0 -z-10 bg-[#120D0A]"
      />

      {/* Subtle Engineering Grid Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-15 [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:48px_48px]"
      />

      {/* Main Hero Copy & CTAs */}
      <motion.div
        style={prefersReducedMotion ? {} : { y: contentParallaxY, opacity: contentOpacity }}
        className="pointer-events-none relative z-10 mx-auto w-full max-w-7xl px-6 pt-24 pb-20 sm:pt-28 sm:pb-24 lg:px-10 lg:pt-32 lg:pb-24"
      >
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-[#E65100]"
          >
            <span className="h-1.5 w-1.5 bg-[#E65100]" />
            <span>JMV INFRA · ENGINEERING & INFRASTRUCTURE</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            className="mt-6 font-sans text-4xl font-extrabold uppercase leading-[1.02] tracking-tight text-white drop-shadow-xs sm:text-6xl lg:text-[4.75rem]"
          >
            <span className="block">BUILDING TODAY.</span>
            <span className="mt-1 block text-white/95">STRONGER TOMORROW.</span>
          </motion.h1>

          {/* Short Supporting Paragraph */}
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-200 sm:text-lg sm:leading-8"
          >
            JMV Infra delivers civil construction, infrastructure and engineering services across
            Mumbai, Ahmedabad and surrounding project locations.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
            className="pointer-events-auto mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4"
          >
            <Link
              to="/projects"
              className="inline-flex items-center justify-center bg-[#E65100] px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-white shadow-lg shadow-black/20 transition-all hover:bg-[#BF360C]"
            >
              EXPLORE OUR WORK
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center border border-white/35 bg-black/25 px-7 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-white backdrop-blur-xs transition-colors hover:border-white hover:bg-white/15"
            >
              GET IN TOUCH
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
