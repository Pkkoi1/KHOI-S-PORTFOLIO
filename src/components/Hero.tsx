import { useEffect, useRef, type SyntheticEvent } from "react";
import { FaArrowRight } from "react-icons/fa";
import { useLanguage } from "../context/LanguageContext";

const bubbles = [
  { size: 34, left: "8%", bottom: "12%", delay: "0s", duration: "12s" },
  { size: 58, left: "18%", bottom: "-8%", delay: "2s", duration: "16s" },
  { size: 24, left: "31%", bottom: "5%", delay: "5s", duration: "11s" },
  { size: 76, left: "43%", bottom: "-15%", delay: "1s", duration: "18s" },
  { size: 42, left: "57%", bottom: "-5%", delay: "7s", duration: "14s" },
  { size: 28, left: "69%", bottom: "8%", delay: "3s", duration: "12s" },
  { size: 64, left: "81%", bottom: "-12%", delay: "6s", duration: "17s" },
  { size: 36, left: "93%", bottom: "3%", delay: "4s", duration: "13s" },
];

const Hero = () => {
  const { t } = useLanguage();
  const heroRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const grid = gridRef.current;
    if (!hero || !grid) return undefined;

    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reducedMotion.matches) return undefined;

    let frame = 0;
    let targetX = 0;
    let targetY = 0;
    const updateGrid = () => {
      grid.style.setProperty("--grid-x", `${targetX}px`);
      grid.style.setProperty("--grid-y", `${targetY}px`);
      frame = 0;
    };
    const handlePointerMove = (event: PointerEvent) => {
      const bounds = hero.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      targetX = x * 24;
      targetY = y * 24;
      if (!frame) frame = window.requestAnimationFrame(updateGrid);
    };
    const resetGrid = () => {
      targetX = 0;
      targetY = 0;
      if (!frame) frame = window.requestAnimationFrame(updateGrid);
    };

    hero.addEventListener("pointermove", handlePointerMove);
    hero.addEventListener("pointerleave", resetGrid);
    return () => {
      hero.removeEventListener("pointermove", handlePointerMove);
      hero.removeEventListener("pointerleave", resetGrid);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const scrollToProjects = () => {
    const element = document.getElementById("projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-16 lg:pt-20 overflow-hidden bg-gradient-main"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="hero-bubbles" aria-hidden="true">
          {bubbles.map((bubble, index) => (
            <span
              key={index}
              className="hero-bubble"
              style={{
                width: bubble.size,
                height: bubble.size,
                left: bubble.left,
                bottom: bubble.bottom,
                animationDelay: bubble.delay,
                animationDuration: bubble.duration,
              }}
            />
          ))}
        </div>
        <div
          ref={gridRef}
          className="hero-interactive-grid"
          aria-hidden="true"
        />
        <div
          className="particle w-96 h-96 top-1/4 left-1/4 bg-primary-500/20 animate-float"
          style={{ animationDelay: "0s" }}
        ></div>
        <div
          className="particle w-96 h-96 bottom-1/4 right-1/4 bg-pink-500/20 animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="particle w-72 h-72 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-orange-500/15 animate-float"
          style={{ animationDelay: "4s" }}
        ></div>
        <div
          className="absolute inset-0 bg-[url(&#34;data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' 
          fill-rule='evenodd'%3E%3Cg fill='%23a855f7' fill-opacity='0.03'%3E%3Cpath 
        d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E&#34;)] opacity-50"
        />
      </div>

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="text-center animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-400 text-lg font-medium mb-6 animate-fade-in">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500"></span>
              </span>
              {t("hero.greeting")}
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              <span className="highlight">Phạm Đăng Khôi</span>
            </h1>
            <p className="text-xl sm:text-2xl text-slate-300 mb-4 font-medium gradient-text">
              {t("hero.title")}
            </p>
            <p className="text-lg text-slate-400 mb-8 max-w-xl mx-auto">
              {t("hero.description")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                className="btn btn-primary group relative overflow-hidden"
                onClick={scrollToProjects}
              >
                {t("hero.viewProjects")}
                <FaArrowRight className="transition-transform group-hover:translate-x-1" />
              </button>
              <button className="btn btn-secondary" onClick={scrollToContact}>
                {t("hero.contact")}
              </button>
            </div>
          </div>

          <div
            className="relative animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            <div className="relative w-full max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-radial from-primary-500/10 via-transparent to-pink-500/10 rounded-full blur-3xl animate-pulse-slow"></div>
              <div
                className="relative aspect-square group"
                style={{ width: "min(100%, 28rem)" }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-pink-500/20 rounded-full blur-xl opacity-50"></div>
                <div className="relative aspect-square rounded-full p-[4px] bg-gradient-to-br from-primary-400 via-pink-400 to-orange-400 hover:from-primary-300 hover:via-pink-300 hover:to-orange-300 transition-all duration-500 animate-gradient-shift bg-[length:200%_auto]">
                  <div className="aspect-square rounded-full bg-dark-900 flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform duration-500 border border-dark-700">
                    <img
                      src="/avt-me.jpg"
                      alt="Profile"
                      className="w-full h-full object-cover rounded-full group-hover:scale-110 group-hover:rotate-2 transition-all duration-700 cursor-pointer"
                      onError={(event: SyntheticEvent<HTMLImageElement>) => {
                        event.currentTarget.style.display = "none";
                        const fallback = event.currentTarget.nextElementSibling as HTMLElement | null;
                        if (fallback) fallback.style.display = "block";
                      }}
                    />
                    <span className="hidden text-4xl font-bold text-primary-600">
                      N/A
                    </span>
                  </div>
                </div>
              </div>
              <div
                className="absolute -top-4 -right-4 w-16 h-16 bg-gradient-to-br from-primary-500 to-pink-500 rounded-2xl shadow-lg flex items-center justify-center border border-primary-400/30 animate-float"
                style={{ animationDelay: "1s" }}
              >
                <div className="w-8 h-8 bg-primary-500/20 rounded-xl"></div>
              </div>
              <div
                className="absolute -bottom-4 -left-4 w-16 h-16 bg-gradient-to-br from-pink-500 to-orange-500 rounded-2xl shadow-lg flex items-center justify-center border border-pink-400/30 animate-float"
                style={{ animationDelay: "2s" }}
              >
                <div className="w-8 h-8 bg-pink-500/20 rounded-xl"></div>
              </div>
              <div
                className="absolute top-1/2 -right-8 w-4 h-4 bg-primary-400/50 rounded-full animate-pulse-slow"
                style={{ animationDelay: "1.5s" }}
              ></div>
              <div
                className="absolute bottom-1/2 -left-8 w-3 h-3 bg-pink-400/50 rounded-full animate-pulse-slow"
                style={{ animationDelay: "2.5s" }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary-500/50 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-1.5 bg-primary-400 rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
