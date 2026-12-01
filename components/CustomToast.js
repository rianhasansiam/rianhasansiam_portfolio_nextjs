'use client'

import { createContext, useContext, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, XCircle, X } from 'lucide-react'

const ToastContext = createContext()
const toastFallback = {
  toast: {
    success: () => {},
    error: () => {},
  },
  removeToast: () => {},
}

export const useToast = () => {
  const context = useContext(ToastContext)
  if (!context) {
    return toastFallback
  }
  return context
}

export function CustomToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const addToast = useCallback((message, type = 'success') => {
    const id = Date.now() + Math.random()
    const toast = {
      id,
      message,
      type,
    }
    
    setToasts(prev => [...prev, toast])
    
    // Auto remove after 5 seconds
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, 5000)
    
    return id
  }, [])

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id))
  }, [])

  const toast = {
    success: (message) => addToast(message, 'success'),
    error: (message) => addToast(message, 'error'),
  }

  return (
    <ToastContext.Provider value={{ toast, removeToast }}>
      {children}
      {/* Keep notifications above the navbar (9990) and scroll progress (9999). */}
      <div className="pointer-events-none fixed top-4 left-4 right-4 z-[10000] space-y-2 sm:left-auto sm:w-96">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 300, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 300, scale: 0.8 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              role={toast.type === 'error' ? 'alert' : 'status'}
              aria-atomic="true"
              className={`
                pointer-events-auto w-full p-4 rounded-lg shadow-lg backdrop-blur-sm border
                ${toast.type === 'success' 
                  ? 'bg-green-700/95 border-green-400 text-white'
                  : 'bg-red-700/95 border-red-400 text-white'
                }
              `}
            >
              <div className="flex items-center gap-3">
                <div className="flex-shrink-0">
                  {toast.type === 'success' ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    <XCircle className="w-5 h-5" />
                  )}
                </div>
                <p className="min-w-0 break-words text-sm font-medium flex-1">{toast.message}</p>
                <button
                  type="button"
                  aria-label="Dismiss notification"
                  onClick={() => removeToast(toast.id)}
                  className="flex-shrink-0 p-1 hover:bg-white/20 rounded transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  )
}
