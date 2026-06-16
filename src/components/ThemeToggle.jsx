import { useThemeStore } from '../store/useStore'
import { SunIcon, MoonIcon } from './Icon'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useThemeStore()

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-lg border border-brand-grey-400/30 dark:border-brand-grey-700 hover:bg-brand-grey-900/5 dark:hover:bg-brand-white/10 transition-all duration-300"
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      {theme === 'light' ? (
        <MoonIcon className="w-5 h-5 text-brand-grey-900" />
      ) : (
        <SunIcon className="w-5 h-5 text-brand-white" />
      )}
    </button>
  )
}
