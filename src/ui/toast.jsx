import React, { createContext, useContext, useCallback, useMemo, useState } from 'react'

const ToastContext = createContext(null)

export function ToastProvider({ children }){
  const [toasts, setToasts] = useState([])

  const push = useCallback((message, type='info') => {
    const id = Math.random().toString(16).slice(2)
    const toast = { id, message, type }
    setToasts(prev => [toast, ...prev].slice(0, 5))
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 2600)
  }, [])

  const api = useMemo(() => ({ push }), [push])

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div style={{ position:'fixed', right:16, bottom:16, display:'grid', gap:10, zIndex: 50 }}>
        {toasts.map(t => (
          <div key={t.id}
            style={{
              maxWidth: 360,
              padding: '12px 14px',
              borderRadius: 16,
              border: '1px solid rgba(148,163,184,0.22)',
              background: 'rgba(2,6,23,0.78)',
              boxShadow: '0 10px 30px rgba(0,0,0,.35)',
              color: '#e5e7eb'
            }}>
            <div style={{ fontSize: 14, lineHeight: 1.35 }}>
              {t.message}
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast(){
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast faqat ToastProvider ichida ishlaydi')
  return ctx
}
