import { useEffect, useState } from 'react'
import WorldGlobe from './WorldGlobe'
import './PortfolioPage.css'

const SERVICES = [
  {
    id: 'gestion',
    index: '01',
    title: 'Sistemas de gestión y software a medida',
    text: 'Desarrollamos sistemas personalizados para administrar negocios, controlar procesos, organizar información y automatizar tareas. Cada solución se adapta a la forma de trabajar de cada organización.',
  },
  {
    id: 'escritorio',
    index: '02',
    title: 'Aplicaciones de escritorio',
    text: 'Creamos programas instalables para Windows, diseñados para trabajar de manera ágil y confiable en las tareas cotidianas.',
  },
  {
    id: 'movil',
    index: '03',
    title: 'Aplicaciones móviles',
    text: 'Llevamos tus proyectos al teléfono con aplicaciones pensadas para acceder a información, gestionar operaciones y trabajar desde cualquier lugar.',
  },
  {
    id: 'comercial',
    index: '04',
    title: 'Desarrollo web',
    text: 'Diseñamos y desarrollamos sitios web, plataformas y aplicaciones online para presentar servicios, conectar usuarios y gestionar operaciones desde internet.',
  },
]

const STEPS = [
  {
    index: '01',
    title: 'Análisis y descubrimiento',
    text: 'Conocemos tu idea, entendemos la necesidad y analizamos qué tiene que resolver el software, quiénes lo van a utilizar y cómo debería funcionar.',
  },
  {
    index: '02',
    title: 'Planificación y alcance',
    text: 'Definimos las funcionalidades, las prioridades y la tecnología más adecuada. Establecemos qué incluirá la primera versión y cómo se desarrollará.',
  },
  {
    index: '03',
    title: 'Diseño y desarrollo',
    text: 'Construimos la solución por etapas, compartiendo avances y habilitando pruebas para validar que cada funcionalidad responda a lo esperado.',
  },
  {
    index: '04',
    title: 'Implementación y evolución',
    text: 'Ponemos el software en funcionamiento y acompañamos su evolución con mejoras, nuevas funcionalidades y adaptaciones según las necesidades del proyecto.',
  },
]

const MODES = [
  {
    index: '01',
    title: 'Propuestas personalizadas',
    text: 'Evaluamos cada necesidad y definimos una propuesta acorde al alcance del desarrollo.',
  },
  {
    index: '02',
    title: 'Desarrollo por etapas',
    text: 'Organizamos el trabajo en etapas para avanzar de manera ordenada y validar los resultados.',
  },
  {
    index: '03',
    title: 'Soluciones escalables',
    text: 'Diseñamos cada proyecto contemplando la posibilidad de incorporar nuevas funcionalidades y mejoras en el futuro.',
  },
  {
    index: '04',
    title: 'Acompañamiento',
    text: 'La implementación y las necesidades posteriores se pueden contemplar dentro de la propuesta de trabajo.',
  },
]

function StepArt({ index }) {
  if (index === '02') {
    return (
      <svg className="service-art step-art" viewBox="0 0 48 36" aria-hidden="true">
        <path d="M8 12h8M8 12v8M40 12h-8M40 12v8M8 26h8M8 26v-8M40 26h-8M40 26v-8" />
        <path d="M18 18h12" />
      </svg>
    )
  }
  if (index === '03') {
    return (
      <svg className="service-art step-art" viewBox="0 0 48 36" aria-hidden="true">
        <path d="M8 24 24 31 40 24" />
        <path d="M8 18 24 25 40 18" />
        <path d="M8 12 24 19 40 12 24 5z" />
      </svg>
    )
  }
  if (index === '04') {
    return (
      <svg className="service-art step-art" viewBox="0 0 48 36" aria-hidden="true">
        <path d="M10 26c6-2 10-8 12-14" />
        <path d="M22 10h8v8" />
        <circle cx="12" cy="26" r="2.2" />
      </svg>
    )
  }
  return (
    <svg className="service-art step-art" viewBox="0 0 48 36" aria-hidden="true">
      <circle cx="20" cy="16" r="7" />
      <path d="m25.5 21.5 8 8" />
    </svg>
  )
}

function ModeArt({ index }) {
  if (index === '02') {
    return (
      <svg className="service-art step-art" viewBox="0 0 48 36" aria-hidden="true">
        <path d="M7 28h9v-7h9v-7h9v-7h7" />
      </svg>
    )
  }
  if (index === '03') {
    return (
      <svg className="service-art step-art" viewBox="0 0 48 36" aria-hidden="true">
        <rect x="8" y="20" width="7" height="10" rx="1.5" />
        <rect x="20.5" y="13" width="7" height="17" rx="1.5" />
        <rect x="33" y="6" width="7" height="24" rx="1.5" />
      </svg>
    )
  }
  if (index === '04') {
    return (
      <svg className="service-art step-art" viewBox="0 0 48 36" aria-hidden="true">
        <circle cx="16" cy="12" r="3.2" />
        <circle cx="32" cy="12" r="3.2" />
        <path d="M9 27c.8-4.4 3.2-6.4 7-6.4s6.2 2 7 6.4" />
        <path d="M25 27c.8-4.4 3.2-6.4 7-6.4s6.2 2 7 6.4" />
      </svg>
    )
  }
  return (
    <svg className="service-art step-art" viewBox="0 0 48 36" aria-hidden="true">
      <path d="M14 8h14l8 8v14H14z" />
      <path d="M28 8v8h8" />
      <path d="M20 22h12" />
    </svg>
  )
}

function ServiceArt({ id }) {
  if (id === 'escritorio') {
    return (
      <svg className="service-art" viewBox="0 0 140 78" aria-hidden="true">
        <rect x="18" y="8" width="104" height="52" rx="8" />
        <path d="M52 68h36M70 60v8" />
      </svg>
    )
  }
  if (id === 'movil') {
    return (
      <svg className="service-art" viewBox="0 0 140 78" aria-hidden="true">
        <rect x="54" y="6" width="32" height="66" rx="8" />
        <path d="M64 14h12" />
      </svg>
    )
  }
  if (id === 'comercial') {
    return (
      <svg className="service-art" viewBox="0 0 140 78" aria-hidden="true">
        <path d="M18 50 70 16l52 34" />
        <path d="M32 46v22h76V46" />
        <path d="M62 68V50h16v18" />
      </svg>
    )
  }
  return (
    <svg className="service-art" viewBox="0 0 140 78" aria-hidden="true">
      <rect x="10" y="14" width="52" height="50" rx="8" />
      <rect x="74" y="14" width="56" height="20" rx="6" />
      <rect x="74" y="44" width="56" height="20" rx="6" />
    </svg>
  )
}

const NAV = [
  { id: 'servicios', label: 'Servicios' },
  { id: 'proceso', label: 'Proceso' },
  { id: 'modalidad', label: 'Modalidad' },
  { id: 'contacto', label: 'Contacto' },
]

export default function PortfolioPage({ profile }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('inicio')
  const year = new Date().getFullYear()

  useEffect(() => {
    document.title = 'Tu idea digital — JRNCarrizo'
  }, [])

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = ['inicio', ...NAV.map((item) => item.id)]
    function markSection() {
      const line = window.scrollY + 96
      let current = ids[0]
      for (const id of ids) {
        const node = document.getElementById(id)
        if (node && node.offsetTop <= line) current = id
      }
      setActiveSection(current)
    }
    markSection()
    window.addEventListener('scroll', markSection, { passive: true })
    return () => window.removeEventListener('scroll', markSection)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  function goTo(id) {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const whatsappHref = profile.whatsapp
    ? `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent('Hola, quiero conversar sobre un desarrollo de software.')}`
    : `mailto:${profile.email || ''}`

  return (
    <div className="firm">
      <a className="skip" href="#contenido">Saltar al contenido</a>

      <header className={`topbar${scrolled ? ' is-scrolled' : ''}`}>
        <div className="topbar__inner">
          <a className="logo" href="#inicio" onClick={(event) => { event.preventDefault(); goTo('inicio') }}>
            <span className="logo__mark" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="8.25" />
                <ellipse cx="12" cy="12" rx="3.4" ry="8.25" />
                <path d="M4 12h16" />
                <path d="M5.2 8.4c2.1 1.1 4.4 1.6 6.8 1.6s4.7-.5 6.8-1.6" />
                <path d="M5.2 15.6c2.1-1.1 4.4-1.6 6.8-1.6s4.7.5 6.8 1.6" />
              </svg>
            </span>
            <span className="logo__text">
              <span className="logo__name">Tu idea digital</span>
              <span className="logo__sub">JRNCarrizo</span>
            </span>
          </a>

          <nav className="topnav" aria-label="Secciones">
            {NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeSection === item.id ? 'is-active' : ''}
                onClick={(event) => { event.preventDefault(); goTo(item.id) }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="topbar__end">
            <a className="cta cta--nav" href={whatsappHref} target="_blank" rel="noreferrer">
              <span>Reunión</span>
              <i aria-hidden="true">→</i>
            </a>
            <button
              type="button"
              className={`nav-toggle${menuOpen ? ' is-open' : ''}`}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="drawer">
          {NAV.map((item) => (
            <a key={item.id} href={`#${item.id}`} onClick={(event) => { event.preventDefault(); goTo(item.id) }}>
              {item.label}
            </a>
          ))}
          <a href={whatsappHref} target="_blank" rel="noreferrer">Solicitar reunión</a>
        </div>
      )}

      <main id="contenido">
        <section className="hero-stage" id="inicio">
          <div className="hero">
            <div className="hero__copy">
              <p className="kicker">Desarrollo de software a medida.</p>
              <h1>De tu idea a una solución real.</h1>
              <p className="lede">
                Transformamos necesidades e ideas en herramientas digitales diseñadas para funcionar, simplificar procesos y resolver problemas reales.
              </p>
              <div className="hero__actions">
                <a className="cta" href={whatsappHref} target="_blank" rel="noreferrer">
                  <span>Solicitar una reunión</span>
                  <i aria-hidden="true">→</i>
                </a>
                <button type="button" className="cta cta--quiet" onClick={() => goTo('proceso')}>
                  <span>Ver el proceso</span>
                </button>
              </div>
            </div>
            <WorldGlobe />
          </div>
        </section>

        <section className="services" id="servicios" aria-labelledby="services-title">
          <div className="section-head">
            <p className="kicker">Servicios</p>
            <h2 id="services-title">Soluciones digitales para cada necesidad.</h2>
            <p>Desarrollamos herramientas digitales a medida, desde sistemas de gestión hasta aplicaciones y plataformas web.</p>
          </div>
          <div className="service-grid">
            {SERVICES.map((service) => (
              <article key={service.id}>
                <ServiceArt id={service.id} />
                <span>{service.index}</span>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="process" id="proceso" aria-labelledby="process-title">
          <div className="section-head">
            <p className="kicker">Proceso</p>
            <h2 id="process-title">De la idea al producto en funcionamiento.</h2>
            <p>Cada proyecto tiene su propio camino. Trabajamos por etapas para transformar una necesidad en una solución concreta.</p>
          </div>
          <ol className="steps">
            {STEPS.map((step) => (
              <li key={step.index}>
                <StepArt index={step.index} />
                <span>{step.index}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="modality" id="modalidad" aria-labelledby="modality-title">
          <div className="section-head">
            <p className="kicker">Modalidad de trabajo</p>
            <h2 id="modality-title">Cada proyecto tiene su propio alcance.</h2>
            <p>No trabajamos con soluciones genéricas ni paquetes predefinidos. Cada desarrollo se plantea según las necesidades, funcionalidades y objetivos del proyecto.</p>
          </div>
          <div className="service-grid">
            {MODES.map((mode) => (
              <article key={mode.index}>
                <ModeArt index={mode.index} />
                <span>{mode.index}</span>
                <h3>{mode.title}</h3>
                <p>{mode.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="contact" id="contacto" aria-labelledby="contact-title">
          <div className="contact__panel">
            <p className="kicker kicker--light">Hablemos de tu proyecto</p>
            <h2 id="contact-title">¿Tenés una idea? Hagámosla realidad.</h2>
            <p className="contact__lead">
              Contame qué necesitás, qué problema querés resolver o qué proyecto tenés en mente. Podemos empezar desde cero.
            </p>
            <div className="contact__actions">
              <a className="cta" href={whatsappHref} target="_blank" rel="noreferrer">
                <span>Escribime por WhatsApp</span>
                <i aria-hidden="true">→</i>
              </a>
              {profile.email && (
                <a className="cta cta--quiet" href={`mailto:${profile.email}`}>
                  <span>{profile.email}</span>
                </a>
              )}
            </div>
          </div>
          <footer className="colophon">
            <div className="colophon__top">
              <div className="colophon__brand">
                <strong>Tu idea digital</strong>
                <span>JRNCarrizo · Desarrollo de software a medida</span>
              </div>
              <div className="colophon__social">
                {profile.linkedin && (
                  <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                    <svg viewBox="0 0 24 24"><path d="M6.5 9H4V20h2.5V9zM5.2 4a1.6 1.6 0 1 0 .1 3.2A1.6 1.6 0 0 0 5.2 4zM20 20h-2.5v-5.6c0-1.5-.6-2.5-2-2.5-1 0-1.6.7-1.9 1.3-.1.2-.1.6-.1.9V20H11V9h2.4v1.6c.5-.8 1.4-1.8 3.3-1.8 2.4 0 4.3 1.6 4.3 4.9V20z" /></svg>
                  </a>
                )}
                {profile.github && (
                  <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                    <svg viewBox="0 0 24 24"><path d="M12 2.2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.2-3.4-1.2-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.2-4.6-1.1-4.6-5a3.9 3.9 0 0 1 1-2.7 3.6 3.6 0 0 1 .1-2.6s.8-.3 2.8 1a9.7 9.7 0 0 1 5 0c2-1.3 2.8-1 2.8-1a3.6 3.6 0 0 1 .1 2.6 3.9 3.9 0 0 1 1 2.7c0 3.9-2.4 4.8-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0 0 12 2.2z" /></svg>
                  </a>
                )}
                {profile.instagram && (
                  <a href={profile.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
                    <svg className="is-line" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4" /><circle cx="12" cy="12" r="3.5" /><circle cx="17.2" cy="6.8" r="0.8" fill="currentColor" stroke="none" /></svg>
                  </a>
                )}
              </div>
            </div>
            <ul className="colophon__facts">
              {profile.email && (
                <li>
                  <a href={`mailto:${profile.email}`}>
                    <svg viewBox="0 0 24 24"><rect x="3.5" y="5.5" width="17" height="13" rx="2" /><path d="m4.5 7.5 7.5 5.5 7.5-5.5" /></svg>
                    <span><small>Correo</small>{profile.email}</span>
                  </a>
                </li>
              )}
              {profile.phone && (
                <li>
                  <a href={`tel:${profile.phone.replace(/[^\d+]/g, '')}`}>
                    <svg viewBox="0 0 24 24"><path d="M8 3.5h2.2l1.2 3.2-1.8 1.1a12 12 0 0 0 5.6 5.6l1.1-1.8 3.2 1.2V15a2 2 0 0 1-2.2 2A14.5 14.5 0 0 1 6 5.7 2 2 0 0 1 8 3.5z" /></svg>
                    <span><small>Teléfono</small>{profile.phone}</span>
                  </a>
                </li>
              )}
              {profile.location && (
                <li>
                  <span>
                    <svg viewBox="0 0 24 24"><path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z" /><circle cx="12" cy="11" r="2.2" /></svg>
                    <span><small>Base</small>{profile.location}</span>
                  </span>
                </li>
              )}
            </ul>
            <p className="colophon__legal">© {year} Tu idea digital</p>
          </footer>
        </section>
      </main>
    </div>
  )
}
