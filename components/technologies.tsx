"use client"

import { useEffect, useRef } from "react"

const technologies = [
  {
    name: "JavaScript",
    description: "Lenguaje principal para lógica de negocio y frontend",
  },
  {
    name: "React",
    description: "Interfaces de usuario reactivas y basadas en componentes",
  },
  {
    name: "Next.js",
    description: "Framework de producción con SSR, API Routes y optimización",
  },
  {
    name: "C#",
    description: "Desarrollo backend con .NET para soluciones empresariales",
  },
  {
    name: "APIs REST",
    description: "Diseño e integración de servicios RESTful escalables",
  },
  {
    name: "SQL",
    description: "Modelado de datos, consultas complejas y optimización",
  },
]

export function Technologies() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target
              .querySelectorAll<HTMLElement>(".fade-in-up")
              .forEach((el, i) => {
                setTimeout(() => el.classList.add("visible"), i * 80)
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
      id="tecnologias"
      ref={sectionRef}
      className="py-24 md:py-32 px-6"
      aria-labelledby="tech-heading"
    >
      <div className="max-w-5xl mx-auto">
        <div className="fade-in-up mb-12 md:mb-16">
          <p className="font-mono text-xs text-accent tracking-widest uppercase mb-3">
            03 / Tecnologías
          </p>
          <h2
            id="tech-heading"
            className="text-3xl md:text-4xl font-bold text-foreground text-balance"
          >
            Stack que domino.
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-px bg-border">
          {technologies.map((tech) => (
            <div
              key={tech.name}
              className="fade-in-up bg-background p-6 md:p-8 flex flex-col gap-2 group hover:bg-card transition-colors"
            >
              <p className="font-mono text-base font-semibold text-foreground group-hover:text-accent transition-colors">
                {tech.name}
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {tech.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
