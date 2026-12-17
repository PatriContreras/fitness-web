import { useState } from 'react'

const INSTAGRAM_URL = 'https://www.instagram.com/aprea90?gwpx=M2IyaDYya21pMGM0'

const plans = [
  { name: 'MENSUAL', duration: '1 mes', price: '80', detail: 'Para empezar a construir el hábito.', featured: false },
  { name: 'TRIMESTRAL', duration: '3 meses', price: '220', detail: 'El tiempo para empezar a notar el cambio.', featured: true, saving: 'AHORRA 20 €' },
  { name: 'SEMESTRAL', duration: '6 meses', price: '420', detail: 'Compromiso, constancia y evolución.', featured: false, saving: 'AHORRA 60 €' },
]

const services = [
  { number: '01', title: 'ENTRENAMIENTO', text: 'Un plan diseñado para tus objetivos, tu nivel y tu ritmo de vida. Sin fórmulas genéricas.' },
  { number: '02', title: 'NUTRICIÓN', text: 'Una estrategia de alimentación personalizada, realista y sostenible. Que encaje contigo.' },
  { number: '03', title: 'SEGUIMIENTO', text: 'Revisamos tu evolución cada semana y ajustamos el plan para que sigas avanzando.' },
]

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? '↗' : '→'}</span>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#inicio" onClick={closeMenu} aria-label="David Aprea, inicio">
          <span>DAVID APREA</span>
          <small>FITNESS TRAINER</small>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen}>
          <span /><span />
        </button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'} aria-label="Navegación principal">
          <a href="#filosofia" onClick={closeMenu}>FILOSOFÍA</a>
          <a href="#quien-soy" onClick={closeMenu}>QUIÉN SOY</a>
          <a href="#servicios" onClick={closeMenu}>QUÉ HAGO</a>
          <a href="#planes" onClick={closeMenu}>PLANES</a>
          <a className="nav-cta" href={INSTAGRAM_URL} target="_blank" rel="noreferrer" onClick={closeMenu}>HABLEMOS <Arrow diagonal /></a>
        </nav>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> ENTRENAMIENTO PERSONAL ONLINE</p>
          <h1>NO SE TRATA<br />SOLO DE <em>ENTRENAR.</em><br />SE TRATA DE<br /><span className="outline-text">TRANSFORMARTE.</span></h1>
          <div className="hero-bottom">
            <p>Entrenamiento y nutrición personalizados para construir una versión más fuerte de ti. A tu ritmo. Con un plan. Con seguimiento.</p>
            <a className="button button-lime" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">EMPIEZA TU CAMBIO <Arrow diagonal /></a>
          </div>
        </div>
        <div className="hero-visual">
          <img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1400&q=85" alt="Espacio de entrenamiento con equipamiento deportivo" />
          <div className="hero-index">01 / 04 <span>—</span> YOUR NEXT CHAPTER</div>
        </div>
        <div className="hero-vertical">DISCIPLINA · CONSTANCIA · EVOLUCIÓN</div>
      </section>

      <div className="ticker" aria-label="Entrena con intención">
        <div className="ticker-track"><span>MOVE WITH PURPOSE • TRAIN WITH INTENT • BUILD YOURSELF • </span><span>MOVE WITH PURPOSE • TRAIN WITH INTENT • BUILD YOURSELF • </span></div>
      </div>

      <section className="intro section-pad" id="filosofia">
        <div className="section-kicker"><span>01</span> / LA FILOSOFÍA</div>
        <div className="intro-content">
          <h2>EL CAMBIO NO<br />ES UN DESTINO.<br /><em>ES TU FORMA</em><br />DE AVANZAR.</h2>
          <div className="intro-text">
            <p className="large-copy">No necesitas hacerlo perfecto. Necesitas un plan que tenga sentido para ti y alguien que te acompañe en el proceso.</p>
            <p>Mi enfoque combina entrenamiento, nutrición y seguimiento para ayudarte a conseguir resultados que puedas mantener. Porque cada persona parte de un punto diferente. Y tu plan también debería hacerlo.</p>
            <a className="text-link" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">CONOCE MI ENFOQUE <Arrow diagonal /></a>
          </div>
        </div>
        <div className="intro-mark">DA<span>.</span></div>
      </section>


      <section className="about section-pad" id="quien-soy">
        <div className="section-kicker"><span>02</span> / QUIÉN SOY</div>
        <div className="about-content">
          <div className="about-heading">
            <h2>ENTRENAR PARA<br /><em>SER AUTÓNOMO.</em></h2>
            <p className="about-lead">Soy entrenador personal especializado en recomposición corporal y ganancia de masa muscular.</p>
          </div>
          <div className="about-copy">
            <p>A lo largo de los años he trabajado con personas de distintas edades, niveles y objetivos, acompañándolas a mejorar su condición física, ganar fuerza y construir hábitos que puedan mantener. También conozco de primera mano el esfuerzo, la constancia y el aprendizaje que hay detrás de ese proceso.</p>
            <p>Para mí, ser entrenador va mucho más allá de preparar rutinas. Quiero inspirarte, apoyarte y ayudarte a encontrar una forma de entrenar y alimentarte que encaje de verdad con tu vida. Creo en el equilibrio, en la constancia y en el progreso real; no en los milagros ni en las soluciones rápidas.</p>
            <p>Mi objetivo no es que dependas de mí para siempre. Quiero darte las herramientas y los conocimientos para que, con el tiempo, sepas entrenar, comer y cuidar de ti por tu cuenta, manteniendo ese estilo de vida de forma autónoma.</p>
            <a className="text-link" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">HABLEMOS DE TUS OBJETIVOS <Arrow diagonal /></a>
          </div>
        </div>
      </section>

      <section className="services section-pad" id="servicios">
        <div className="section-kicker"><span>03</span> / CÓMO PUEDO AYUDARTE</div>
        <div className="services-heading">
          <h2>TODO CONECTA.<br /><em>TU PLAN TAMBIÉN.</em></h2>
          <p>Tres pilares. Un objetivo: que avances de forma inteligente y sostenible.</p>
        </div>
        <div className="service-list">
          {services.map((service) => (
            <article className="service-row" key={service.number}>
              <span className="service-number">{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </article>
          ))}
        </div>
        <div className="services-image">
          <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1600&q=85" alt="Persona entrenando fuerza en el gimnasio" loading="lazy" />
          <div className="image-caption"><span>NO HAY ATAJOS.</span><span>HAY PROCESO.</span></div>
        </div>
      </section>

      <section className="method section-pad">
        <div className="section-kicker"><span>04</span> / EL PROCESO</div>
        <div className="method-top">
          <h2>MENOS IMPROVISAR.<br /><em>MÁS EVOLUCIONAR.</em></h2>
          <p>Un proceso claro, adaptado a ti y pensado para que cada paso cuente.</p>
        </div>
        <div className="steps">
          <div className="step"><span>01 — EMPEZAMOS</span><h3>Definimos<br />tu objetivo.</h3><p>Hablamos de dónde estás y dónde quieres llegar.</p></div>
          <div className="step"><span>02 — PERSONALIZAMOS</span><h3>Creamos<br />tu plan.</h3><p>Entrenamiento y nutrición adaptados a tu realidad.</p></div>
          <div className="step"><span>03 — AVANZAMOS</span><h3>Medimos<br />tu progreso.</h3><p>Seguimiento semanal para ajustar y mejorar.</p></div>
          <div className="step"><span>04 — EVOLUCIONAMOS</span><h3>Vamos<br />a por más.</h3><p>Tu plan evoluciona contigo y con tus resultados.</p></div>
        </div>
      </section>

      <section className="pricing section-pad" id="planes">
        <div className="section-kicker"><span>05</span> / ELIGE TU COMPROMISO</div>
        <div className="pricing-heading">
          <h2>INVIERTE EN <em>TI.</em></h2>
          <p>Todos los planes incluyen entrenamiento personalizado, nutrición y seguimiento semanal.</p>
        </div>
        <div className="plans">
          {plans.map((plan) => (
            <article className={plan.featured ? 'plan plan-featured' : 'plan'} key={plan.name}>
              <div className="plan-top"><span>{plan.name}</span>{plan.saving && <small>{plan.saving}</small>}</div>
              <div className="plan-price"><span>€</span>{plan.price}<small>/{plan.duration}</small></div>
              <p>{plan.detail}</p>
              <div className="plan-includes"><span>✓ Entrenamiento personalizado</span><span>✓ Plan de nutrición</span><span>✓ Seguimiento semanal</span></div>
              <a className={plan.featured ? 'button button-dark' : 'button button-outline'} href={INSTAGRAM_URL} target="_blank" rel="noreferrer">QUIERO EMPEZAR <Arrow diagonal /></a>
            </article>
          ))}
        </div>
        <p className="pricing-note">¿Tienes dudas sobre qué plan elegir? <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Lo hablamos <Arrow diagonal /></a></p>
      </section>

      <section className="final-cta">
        <div className="final-cta-image"><img src="https://images.unsplash.com/photo-1534258936925-c58bed479fcb?auto=format&fit=crop&w=1800&q=85" alt="Entrenamiento funcional en un entorno urbano" loading="lazy" /></div>
        <div className="final-cta-content">
          <p className="eyebrow"><span className="eyebrow-line" /> TU SIGUIENTE PASO</p>
          <h2>TU CAMBIO<br />EMPIEZA CON<br /><em>UNA DECISIÓN.</em></h2>
          <a className="button button-lime" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">HABLEMOS POR INSTAGRAM <Arrow diagonal /></a>
        </div>
      </section>

      <footer className="footer">
        <a className="wordmark footer-brand" href="#inicio"><span>DAVID APREA</span><small>FITNESS TRAINER</small></a>
        <span className="footer-note">ENTRENA CON INTENCIÓN. VIVE EN MOVIMIENTO.</span>
        <a className="footer-social" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">INSTAGRAM <Arrow diagonal /></a>
        <span className="copyright">© {new Date().getFullYear()} DAVID APREA. TODOS LOS DERECHOS RESERVADOS.</span>
      </footer>
    </main>
  )
}

export default App