import { useNotificationStore } from '../store/useStore'
import { motion, AnimatePresence } from 'framer-motion'

export default function Notification() {
  const { notification, clearNotification } = useNotificationStore()

  return (
    <AnimatePresence>
      {notification && (
        <motion.div
          initial={{ opacity: 0, y: -20, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: -20, x: '-50%' }}
          className={`fixed top-24 left-1/2 z-[100] px-6 py-3 rounded-lg shadow-lg text-sm font-medium ${
            notification.type === 'success'
              ? 'bg-brand-grey-900 text-brand-white dark:bg-brand-white dark:text-brand-black'
              : 'bg-red-600 text-white'
          }`}
          role="alert"
        >
          <div className="flex items-center gap-3">
            <span>{notification.message}</span>
            <button
              onClick={clearNotification}
              className="opacity-70 hover:opacity-100 transition-opacity"
              aria-label="Dismiss notification"
            >
              &times;
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
