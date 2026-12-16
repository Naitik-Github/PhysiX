
import { Orbit, Sun, Moon, FlaskConical } from 'lucide-react'

function Navbar({ theme, setTheme, page, setPage }) {
  return (
    <header className="navbar">
      <button
        className="brand"
        onClick={() => setPage('home')}
      >
        <Orbit size={28} />
        <span>physix.</span>
      </button>

      <nav className="nav-links" aria-label="Main navigation">
        {['Home', 'Learn', 'Explore', 'Practice'].map((name) => (
          <button
            key={name}
            className={
              page === name.toLowerCase() ? 'active' : ''
            }
            aria-current={
              page === name.toLowerCase() ? 'page' : undefined
            }
            onClick={() => setPage(name.toLowerCase())}
          >
            {name}
          </button>
        ))}
      </nav>

      <div className="theme-controls">
        <button
          aria-label="Light theme"
          aria-pressed={theme === 'light'}
          className={theme === 'light' ? 'selected' : ''}
          onClick={() => setTheme('light')}
        >
          <Sun size={18} />
        </button>

        <button
          aria-label="Dark theme"
          aria-pressed={theme === 'dark'}
          className={theme === 'dark' ? 'selected' : ''}
          onClick={() => setTheme('dark')}
        >
          <Moon size={18} />
        </button>

        <button
          aria-label="Scientific theme"
          aria-pressed={theme === 'scientific'}
          className={theme === 'scientific' ? 'selected' : ''}
          onClick={() => setTheme('scientific')}
        >
          <FlaskConical size={18} />
        </button>
      </div>
    </header>
  )
}

export default Navbar
