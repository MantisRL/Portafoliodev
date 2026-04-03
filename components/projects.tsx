"use client"

import { useEffect, useRef } from "react"

const projects = [
  {
    number: "01",
    title: "LinkerCut",
    description:
      "Acortador de enlaces en producción con gestión de URLs y sistema de redirección, utilizado para tráfico real.",
    technologies: ["Next.js", "Node.js", "SQL"],
    url: "https://linkercut.com",
    status: "En producción",
  },
  {
    number: "02",
    title: "EcoCubaPower",
    description:
      "Sitio de marketing de afiliados optimizado para SEO, enfocado en soluciones energéticas y generación de tráfico real.",
    technologies: ["Next.js", "SEO", "Content Strategy"],
    url: "https://ecocubapower.shop",
    status: "En producción",
  },
  {
    number: "03",
    title: "Domicilio Encrucijada",
    description:
      "Plataforma e-commerce completa en producción con gestión de productos, combos y sistema de pago contra entrega.",
    technologies: ["Next.js", "API Routes", "SQL"],
    url: "https://domicilioencrucijada.com",
    status: "En producción",
  },
]

export function Projects() {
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
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="proyectos"
      ref={sectionRef}
      className="py-24 md:py-32 px-6 bg-card"
      aria-labelledby="projects-heading"
    >
      <div className="max-w-5xl mx-auto">
        <div className="flex items-end justify-between mb-12 md:mb-16">
          <div className="fade-in-up">
            <p className="font-mono text-xs text-accent tracking-widest uppercase mb-3">
              02 / Proyectos
            </p>
            <h2
              id="projects-heading"
              className="text-3xl md:text-4xl font-bold text-foreground text-balance"
            >
              Aplicaciones en
              <br />
              producción.
            </h2>
          </div>
        </div>

        <div className="flex flex-col divide-y divide-border">
          {projects.map((project) => (
            <article
              key={project.title}
              className="fade-in-up group py-8 md:py-10"
            >
              <div className="grid md:grid-cols-[80px_1fr_auto] gap-4 md:gap-8 items-start">
                {/* Number */}
                <span className="font-mono text-xs text-muted-foreground pt-1 hidden md:block">
                  {project.number}
                </span>

                {/* Content */}
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <h3 className="text-xl md:text-2xl font-semibold text-foreground group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    <span className="text-xs font-mono px-2 py-0.5 rounded-full border border-green-400/30 text-green-400">
                      {project.status}
                    </span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed text-sm md:text-base max-w-xl">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-xs px-2.5 py-1 bg-secondary text-muted-foreground rounded-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Link */}
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ver ${project.title}`}
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mt-1 shrink-0 group/link"
                >
                  <span className="hidden md:inline group-hover/link:text-accent transition-colors">
                    Ver sitio
                  </span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform"
                    aria-hidden="true"
                  >
                    <path d="M3 13L13 3M13 3H6M13 3v7" />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
