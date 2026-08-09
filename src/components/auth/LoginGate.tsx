import { useState, type FormEvent } from 'react'
import './auth.css'

interface LoginGateProps {
  onLogin: () => void
  onBack: () => void
}

const DEMO_EMAIL = 'admin@focushub.com'
const DEMO_PASSWORD = 'focus123'

export function LoginGate({ onLogin, onBack }: LoginGateProps) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent) {
    event.preventDefault()

    if (email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD) {
      setError('')
      onLogin()
      return
    }

    setError('E-mail ou senha incorretos.')
  }

  return (
    <div className="login-screen">
      <div className="login-card">
        <button onClick={onBack} className="link-back">← Voltar ao início</button>

        <div className="login-head">
          <div className="modern-logo-mark" />
          <h1>Entrar no painel</h1>
          <p>Acesse o painel de gestão do espaço com sua conta de administrador.</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <label className="login-field">
            <span>E-mail</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@focushub.com"
              autoComplete="username"
              required
            />
          </label>

          <label className="login-field">
            <span>Senha</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
              required
            />
          </label>

          {error && <div className="login-error">{error}</div>}

          <button type="submit" className="pay-button">Entrar</button>
        </form>

        <div className="login-hint">
          Demonstração: use <strong>{DEMO_EMAIL}</strong> e senha <strong>{DEMO_PASSWORD}</strong>
        </div>
      </div>
    </div>
  )
}
