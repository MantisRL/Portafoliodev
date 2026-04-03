"use client"

import { useEffect, useRef } from "react"

const highlights = [
  {
    label: "Autodidacta",
    desc: "Aprendizaje continuo y adaptación constante a nuevas tecnologías.",
  },
  {
    label: "Producción real",
    desc: "Proyectos desplegados y utilizados por usuarios reales, no solo demos.",
  },
  {
    label: "Enfoque en negocio",
    desc: "Cada línea de código orientada a generar valor y resolver problemas concretos.",
  },
]

export function About() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target
              .querySelectorAll<HTMLElement>(".fade-in-up")
              .forEach((el, i) => {
                setTimeout(() => el.classList.add("visible"), i * 100)
              })
          }
        })
      },
      { threshold: 0.15 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="sobre-mi"
      ref={sectionRef}
      className="py-24 md:py-32 px-6"
      aria-labelledby="about-heading"
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-[1fr_1.6fr] gap-12 md:gap-20 items-start">
          {/* Label column */}
          <div className="fade-in-up">
            <p className="font-mono text-xs text-accent tracking-widest uppercase mb-3">
              01 / Sobre mí
            </p>
            <h2
              id="about-heading"
              className="text-3xl md:text-4xl font-bold text-foreground leading-tight text-balance"
            >
              Ingeniero que construye
              <br />
              cosas reales.
            </h2>
          </div>

          {/* Content column */}
          <div className="flex flex-col gap-8">
            <p className="fade-in-up text-muted-foreground leading-relaxed text-base md:text-lg">
              Ingeniero en Informática con experiencia desarrollando aplicaciones
              full-stack desde cero. He creado software en producción,
              incluyendo plataformas e-commerce, sistemas de afiliados y
              herramientas web. Me enfoco en resultados, escalabilidad y
              generación de valor real.
            </p>

            <div className="fade-in-up flex flex-col gap-4">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="flex gap-4 items-start border-b border-border pb-4 last:border-0 last:pb-0"
                >
                  <span
                    className="mt-1 w-1.5 h-1.5 rounded-full bg-accent shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-foreground mb-0.5">
                      {item.label}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
