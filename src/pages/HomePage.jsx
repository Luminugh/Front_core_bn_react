import { useState } from 'react'
import {
  ShieldCheck,
  User,
  Lock,
  LogIn,
  BarChart3,
  Landmark,
  FileCheck2,
  Building2,
  ArrowRight,
} from 'lucide-react'
import Logo from '../components/ui/Logo.jsx'
import Carrusel from '../components/ui/Carrusel.jsx'
import { useAuth } from '../hooks/useAuth.js'
import '../styles/home.css'

const slideImage = (src, variant, alt = '') => (
  <div className={`bn-slide-media bn-slide-media--${variant}`}>
    <img src={src} alt={alt} />
  </div>
)

const SLIDES = [
  {
    badge: 'Core bancario',
    titulo: 'Operacion institucional en tiempo real',
    subtitulo: 'Cartera, captaciones, solicitudes, desembolsos y recuperaciones para agencias y jefaturas.',
    svg: slideImage('/image/inclusion-financiera-bn.png', 'people'),
    extra: (
      <div className="carrusel__metrics">
        <span>Dashboard</span>
        <span>Mora</span>
        <span>Captaciones</span>
      </div>
    ),
  },
  {
    badge: 'Gobierno y entidades',
    titulo: 'Seguimiento claro para productos y servicios',
    subtitulo: 'Consulta operativa de creditos, pagos, recaudacion y movimientos por oficina.',
    svg: slideImage('/image/prestamos-gobiernos.png', 'government'),
    extra: (
      <div className="carrusel__metrics">
        <span>Solicitudes</span>
        <span>Comite</span>
        <span>Desembolso</span>
      </div>
    ),
  },
  {
    badge: 'Seguridad primero',
    titulo: 'Acceso interno protegido y trazable',
    subtitulo: 'Diseñado para personal autorizado, con flujos de trabajo ordenados y control de informacion.',
    svg: slideImage('/image/tributos.png', 'government', 'Tributos'),
    extra: (
      <div className="carrusel__metrics">
        <span>Roles</span>
        <span>Agencias</span>
        <span>Control</span>
      </div>
    ),
  },
]

const MODULES = [
  { icon: BarChart3, label: 'Dashboard', text: 'Cartera, mora e indicadores clave.' },
  { icon: Landmark, label: 'Captaciones', text: 'Ahorros y saldos por agencia.' },
  { icon: FileCheck2, label: 'Solicitudes', text: 'Evaluacion, comite y desembolso.' },
]

export default function HomePage() {
  const { loading, error, iniciarSesion } = useAuth()
  const [dni, setDni] = useState('')
  const [password, setPassword] = useState('')
  const [recordar, setRecordar] = useState(true)
  const [olvido, setOlvido] = useState(false)

  function submit(e) {
    e.preventDefault()
    iniciarSesion(dni.trim(), password)
  }

  return (
    <div className="home">
      <div className="home__franja" />

      <header className="home-header">
        <Logo size={54} />
        <nav className="home-header__nav" aria-label="Accesos institucionales">
          <span>Clientes</span>
          <span>Entidades del Gobierno</span>
          <span>Productos y Servicios</span>
        </nav>
        <span className="home-header__chip">
          <ShieldCheck size={15} /> Sistema interno
        </span>
      </header>

      <main className="home-split">
        <section className="split-info" aria-label="Resumen del core bancario">
          <Carrusel slides={SLIDES} intervalo={6500} fill />

          <div className="home-module-row">
            {MODULES.map(({ icon: Icon, label, text }) => (
              <article className="home-module" key={label}>
                <Icon size={20} strokeWidth={2.3} />
                <div>
                  <strong>{label}</strong>
                  <span>{text}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <aside className="split-login">
          <div className="split-login__inner">
            <div className="login-brand-mark">
              <Building2 size={22} />
              <span>Acceso del personal autorizado</span>
            </div>

            <span className="split-login__secure">
              <ShieldCheck size={14} strokeWidth={2.6} /> Conexion segura
            </span>
            <h2>Inicia sesion</h2>
            <p className="split-login__sub">Ingresa con tus credenciales institucionales para operar el core.</p>

            <form onSubmit={submit}>
              <div className="lp-field">
                <label htmlFor="dni">Numero de DNI</label>
                <div className="lp-input">
                  <User className="lp-input__icon" size={18} />
                  <input
                    id="dni"
                    type="text"
                    value={dni}
                    onChange={(e) => setDni(e.target.value)}
                    placeholder="Ej. 12345678"
                    autoComplete="username"
                    required
                  />
                </div>
              </div>

              <div className="lp-field">
                <label htmlFor="pwd">Contrasena</label>
                <div className="lp-input">
                  <Lock className="lp-input__icon" size={18} />
                  <input
                    id="pwd"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Ingresa tu contrasena"
                    autoComplete="current-password"
                    required
                  />
                </div>
              </div>

              <div className="lp-row">
                <label>
                  <input type="checkbox" checked={recordar} onChange={(e) => setRecordar(e.target.checked)} />
                  Recordarme
                </label>
                <button type="button" className="lp-link" onClick={() => setOlvido((v) => !v)}>
                  Olvide mi contrasena
                </button>
              </div>

              {olvido && <div className="lp-hint">Solicita el restablecimiento al administrador de tu agencia.</div>}
              {error && <div className="lp-error">{error}</div>}

              <button className="btn-login" type="submit" disabled={loading}>
                <LogIn size={18} strokeWidth={2.4} />
                {loading ? 'Ingresando...' : 'Iniciar sesion'}
              </button>
            </form>

            <div className="login-quick-links" aria-label="Accesos informativos">
              <a href="#seguridad">
                Seguridad <ArrowRight size={14} />
              </a>
              <a href="#soporte">
                Soporte <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </aside>
      </main>

      <footer className="home-footer-bar">
        <span>Banco de la Nacion - Core bancario</span>
        <span>Ambiente de desarrollo web</span>
      </footer>
    </div>
  )
}
