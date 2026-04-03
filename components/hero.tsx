"use client"

import { useEffect, useRef } from "react"

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    // Slight delay so elements animate in on load
    const timer = setTimeout(() => {
      el.querySelectorAll<HTMLElement>(".fade-in-up").forEach((node, i) => {
        setTimeout(() => node.classList.add("visible"), i * 120)
      })
    }, 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section
      className="relative min-h-screen flex items-center justify-center px-6"
      aria-label="Presentación"
    >
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-foreground) 1px, transparent 1px), linear-gradient(90deg, var(--color-foreground) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
        aria-hidden="true"
      />

      <div ref={containerRef} className="relative max-w-5xl w-full mx-auto">
        <div className="flex flex-col gap-6 md:gap-8">
          <h1 className="fade-in-up text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-foreground leading-[1.05] text-balance">
            Leonardo
            <br />
            Suárez
          </h1>

          <p className="fade-in-up font-mono text-sm text-accent tracking-widest uppercase">
            Full Stack Developer
          </p>

          <p className="fade-in-up max-w-xl text-lg md:text-xl text-muted-foreground leading-relaxed">
            Desarrollo aplicaciones web reales que resuelven problemas y generan
            impacto. Mis proyectos están en producción y son utilizados por
            usuarios reales.
          </p>

          <div className="fade-in-up flex flex-wrap gap-4 pt-2">
            <a
              href="#proyectos"
              className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background text-sm font-medium rounded-sm hover:opacity-85 transition-opacity"
            >
              Ver Proyectos
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M1 7h12M7 1l6 6-6 6" />
              </svg>
            </a>
            <a
              href="#contacto"
              className="inline-flex items-center gap-2 px-6 py-3 border border-border text-foreground text-sm font-medium rounded-sm hover:border-foreground transition-colors"
            >
              Contáctame
            </a>
          </div>

          {/* Status indicator */}
          <div className="fade-in-up flex items-center gap-2 pt-2">
            <span
              className="w-2 h-2 rounded-full bg-green-400 animate-pulse"
              aria-hidden="true"
            />
            <span className="text-xs text-muted-foreground">
              Disponible para trabajo remoto
            </span>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-xs text-muted-foreground font-mono tracking-widest uppercase">
          scroll
        </span>
        <div className="w-px h-8 bg-muted-foreground animate-pulse" aria-hidden="true" />
      </div>
    </section>
  )
}
