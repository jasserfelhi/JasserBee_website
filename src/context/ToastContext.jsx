import { createContext, useCallback, useContext, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'

const ToastContext = createContext(null)

export function ToastProvider({ children }) {
  const { t } = useLanguage()
  const [toasts, setToasts] = useState([])
  const timers = useRef(new Map())

  const dismiss = useCallback((id) => {
    const timer = timers.current.get(id)
    if (timer) {
      window.clearTimeout(timer)
      timers.current.delete(id)
    }
    setToasts((current) => current.filter((toast) => toast.id !== id))
  }, [])

  const toast = useCallback(
    ({ title, message, actionTo, actionLabel, timeout = 5200 }) => {
      const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`
      setToasts((current) => [...current.slice(-2), { id, title, message, actionTo, actionLabel }])
      const timer = window.setTimeout(() => dismiss(id), timeout)
      timers.current.set(id, timer)
      return id
    },
    [dismiss],
  )

  return (
    <ToastContext.Provider value={{ toast, dismiss }}>
      {children}
      <div className="toast-stack" role="status" aria-live="polite" aria-atomic="false">
        {toasts.map((item) => (
          <div className="toast" key={item.id}>
            <span className="toast__mark" aria-hidden="true">
              🐝
            </span>
            <div className="toast__body">
              {item.title && <strong className="toast__title">{item.title}</strong>}
              {item.message && <p className="toast__message">{item.message}</p>}
              {item.actionTo && (
                <Link className="toast__action" to={item.actionTo} onClick={() => dismiss(item.id)}>
                  {item.actionLabel}
                </Link>
              )}
            </div>
            <button
              type="button"
              className="toast__close"
              onClick={() => dismiss(item.id)}
              aria-label={t('toast.close')}
            >
              ×
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (!context) throw new Error('useToast doit être utilisé dans <ToastProvider>')
  return context
}
