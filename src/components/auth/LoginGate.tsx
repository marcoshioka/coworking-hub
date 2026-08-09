import { useEffect, useRef, useState } from 'react'
import './auth.css'
import { decodeGoogleCredential, isEmailAllowed, loadGoogleScript, type GoogleCredentialResponse } from './googleAuth'

interface LoginGateProps {
  onLogin: (email: string) => void
  onBack: () => void
}

const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID

export function LoginGate({ onLogin, onBack }: LoginGateProps) {
  const buttonRef = useRef<HTMLDivElement>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!clientId) {
      setStatus('error')
      setError('Login com Google não configurado (defina VITE_GOOGLE_CLIENT_ID).')
      return
    }

    let cancelled = false

    function handleCredentialResponse(response: GoogleCredentialResponse) {
      const user = decodeGoogleCredential(response.credential)

      if (!user) {
        setError('Não foi possível validar sua conta Google. Tente novamente.')
        return
      }

      if (!isEmailAllowed(user.email)) {
        setError(`A conta ${user.email} não tem acesso ao painel.`)
        return
      }

      setError('')
      onLogin(user.email)
    }

    loadGoogleScript()
      .then(() => {
        if (cancelled || !window.google) return

        window.google.accounts.id.initialize({
          client_id: clientId,
          callback: handleCredentialResponse,
        })

        if (buttonRef.current) {
          window.google.accounts.id.renderButton(buttonRef.current, {
            type: 'standard',
            theme: 'outline',
            size: 'large',
            text: 'signin_with',
            shape: 'pill',
            width: 300,
          })
        }

        setStatus('ready')
      })
      .catch(() => {
        if (!cancelled) {
          setStatus('error')
          setError('Não foi possível carregar o login do Google. Verifique sua conexão.')
        }
      })

    return () => {
      cancelled = true
    }
  }, [onLogin])

  return (
    <div className="login-screen">
      <div className="login-card">
        <button onClick={onBack} className="link-back">← Voltar ao início</button>

        <div className="login-head">
          <div className="modern-logo-mark" />
          <h1>Entrar no painel</h1>
          <p>Acesso restrito à administração do espaço. Entre com uma conta Google autorizada.</p>
        </div>

        <div className="login-google">
          <div ref={buttonRef} />
          {status === 'loading' && <span className="login-google-loading">Carregando…</span>}
        </div>

        {error && <div className="login-error">{error}</div>}
      </div>
    </div>
  )
}
