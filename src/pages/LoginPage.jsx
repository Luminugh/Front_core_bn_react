import { Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.js'
import LoginForm from '../components/forms/LoginForm.jsx'
import Logo from '../components/ui/Logo.jsx'

export default function LoginPage() {
  const { isAuthenticated, loading, error, iniciarSesion } = useAuth()

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  return (
    <div className="login-wrap">
      <div className="login-card">
        <div className="login-card__franja" />
        <Logo size={48} />
        <h1>Core bancario</h1>
        <p>Acceso seguro para personal autorizado del Banco de la Nacion.</p>
        <LoginForm onSubmit={iniciarSesion} loading={loading} error={error} />
      </div>
    </div>
  )
}
