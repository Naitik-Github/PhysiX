
import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Explore from './pages/Explore'
import './App.css'

function App() {
  const [theme, setTheme] = useState('scientific')
  const [page, setPage] = useState('home')

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-theme',
      theme
    )
  }, [theme])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [page])

  return (
    <div className="app">

      <Navbar
        theme={theme}
        setTheme={setTheme}
        page={page}
        setPage={setPage}
      />

      {page === 'home' && (
        <Home setPage={setPage} />
      )}

      {page === 'explore' && (
        <Explore setPage={setPage} />
      )}

      {page === 'learn' && (
        <main className="main-content placeholder">
          <h1>Learn</h1>
          <p>Interactive lessons are coming soon.</p>
        </main>
      )}

      {page === 'practice' && (
        <main className="main-content placeholder">
          <h1>Practice</h1>
          <p>AP-style practice questions are coming soon.</p>
        </main>
      )}

      <footer className="footer">
        See the physics. Understand the world.
      </footer>

    </div>
  )
}

export default App
