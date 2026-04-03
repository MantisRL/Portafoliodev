"use client"

import { useEffect, useRef } from "react"

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target
              .querySelectorAll<HTMLElement>(".fade-in-up")
              .forEach((el, i) => {
                setTimeout(() => el.classList.add("visible"), i * 120)
              })
          }
        })
      },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="contacto"
      ref={sectionRef}
      className="py-24 md:py-40 px-6 bg-card"
      aria-labelledby="contact-heading"
    >
      <div className="max-w-5xl mx-auto">
        <div className="max-w-2xl flex flex-col gap-8">
          <div className="fade-in-up">
            <p className="font-mono text-xs text-accent tracking-widest uppercase mb-3">
              04 / Contacto
            </p>
            <h2
              id="contact-heading"
              className="text-3xl md:text-5xl font-bold text-foreground leading-tight text-balance"
            >
              Disponible inmediatamente para oportunidades remotas.
            </h2>
          </div>

          <p className="fade-in-up text-muted-foreground text-base md:text-lg leading-relaxed">
            Construyamos algo real. Si buscas un desarrollador full-stack que
            entregue resultados concretos, escríbeme directamente.
          </p>

          <div className="fade-in-up flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <a
              href="mailto:leonardosuarez.dev@gmail.com"
              className="inline-flex items-center gap-3 px-6 py-3 bg-foreground text-background text-sm font-medium rounded-sm hover:opacity-85 transition-opacity"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <path d="M2 4h12v8H2zM2 4l6 5 6-5" />
              </svg>
              leonardosuarez.dev@gmail.com
            </a>
          </div>

          <div className="fade-in-up flex items-center gap-2 pt-2">
            <span
              className="w-2 h-2 rounded-full bg-green-400 animate-pulse"
              aria-hidden="true"
            />
            <span className="text-xs text-muted-foreground">
              Disponible ahora · Remoto · Full-time o Freelance
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
