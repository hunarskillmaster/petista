'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'
import { X, CheckCircle, AlertTriangle, Info } from 'lucide-react'

type ToastVariant = 'default' | 'success' | 'warning' | 'info'

interface ToastItem {
  id: string
  title: string
  description?: string
  variant: ToastVariant
  duration?: number
}

interface ToastState {
  toasts: ToastItem[]
}

const TOAST_LIMIT = 5

const toastVariants: Record<ToastVariant, { icon: React.ElementType; color: string }> = {
  default: { icon: Info, color: 'text-blue-PRIMARY' },
  success: { icon: CheckCircle, color: 'text-emerald-600' },
  warning: { icon: AlertTriangle, color: 'text-amber-600' },
  info: { icon: Info, color: 'text-blue-PRIMARY' },
}

const initialState: ToastState = { toasts: [] }

type ToastAction =
  | { type: 'ADD_TOAST'; toast: ToastItem }
  | { type: 'DISMISS_TOAST'; toastId: string }

function reducer(state: ToastState, action: ToastAction): ToastState {
  switch (action.type) {
    case 'ADD_TOAST':
      return {
        ...state,
        toasts: [action.toast, ...state.toasts].slice(0, TOAST_LIMIT),
      }
    case 'DISMISS_TOAST':
      return {
        ...state,
        toasts: state.toasts.filter((t) => t.id !== action.toastId),
      }
    default:
      return state
  }
}

let counter = 0
const generateId = () => {
  counter += 1
  return `toast_${counter}`
}

const ToastProvider = React.createContext<{
  state: ToastState
  dispatch: React.Dispatch<ToastAction>
} | null>(null)

export function useToast() {
  const context = React.useContext(ToastProvider)
  if (!context) throw new Error('useToast must be used within a ToastProvider')
  const { state, dispatch } = context

  const toast = React.useCallback(
    (props: Omit<ToastItem, 'id'>) => {
      dispatch({ type: 'ADD_TOAST', toast: { ...props, id: generateId() } })
    },
    [dispatch],
  )

  const dismiss = React.useCallback(
    (toastId: string) => {
      dispatch({ type: 'DISMISS_TOAST', toastId })
    },
    [dispatch],
  )

  return { toast, dismiss, toasts: state.toasts }
}

interface ToastProviderProps {
  children: React.ReactNode
}

export function ToastProviderComponent({ children }: ToastProviderProps) {
  const [state, dispatch] = React.useReducer(reducer, initialState)
  return (
    <ToastProviderComponentInner value={{ state, dispatch }}>
      {children}
    </ToastProviderComponentInner>
  )
}

const ToastProviderComponentInner = React.memo(
  ({ value, children }: { value: any; children: React.ReactNode }) => (
    <ToastProvider.Provider value={value}>
      {children}
      <ToastList />
    </ToastProvider.Provider>
  ),
)

interface ToastListProps {}
function ToastList() {
  const context = React.useContext(ToastProvider)
  if (!context) return null
  const { state, dispatch } = context

  return (
    <div className="fixed top-4 right-4 z-[310] flex flex-col gap-2 pointer-events-none">
      {state.toasts.map((toast) => {
        const VariantIcon = toastVariants[toast.variant].icon
        return (
          <Toast
            key={toast.id}
            toast={toast}
            onDismiss={() => dispatch({ type: 'DISMISS_TOAST', toastId: toast.id })}
          />
        )
      })}
    </div>
  )
}

interface ToastProps {
  toast: ToastItem
  onDismiss: () => void
}

function Toast({ toast, onDismiss }: ToastProps) {
  const VariantIcon = toastVariants[toast.variant].icon
  const [timer, setTimer] = React.useState<ReturnType<typeof setTimeout> | null>(null)

  React.useEffect(() => {
    if (timer) clearTimeout(timer)
    const t = setTimeout(() => onDismiss(), toast.duration ?? 4000)
    setTimer(t)
    return () => clearTimeout(t)
  }, [toast.id, toast.duration, onDismiss])

  return (
    <div
      className={cn(
        'pointer-events-auto flex items-center gap-3 w-full max-w-xs rounded-lg border border-background p-4 shadow-float',
        'bg-white text-navy-900',
        'animate-in slide-in-from-right-4 duration-200',
      )}
    >
      <div className="flex shrink-0 items-center">
        <VariantIcon className={cn('h-5 w-5', toastVariants[toast.variant].color)} />
      </div>
      <div className="flex-1 space-y-1">
        <h4 className="text-sm font-semibold">{toast.title}</h4>
        {toast.description && (
          <p className="text-xs text-foreground-muted line-clamp-2">
            {toast.description}
          </p>
        )}
      </div>
      <button
        onClick={onDismiss}
        className="shrink-0 rounded-sm p-1 text-foreground-muted hover:bg-ice-LIGHT transition-colors"
        aria-label="Dismiss notification"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}
