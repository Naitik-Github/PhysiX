
import { ArrowUpRight, MoveRight, Zap } from 'lucide-react'
import ForcesVisual from '../components/home/ForcesVisual'

function Home({ setPage }) {
  return (
    <main className="main-content">

      <section className="hero">

        <div className="hero-content">
          <span className="eyebrow">
            BUILT FOR AP PHYSICS 1
          </span>

          <h1>
            Don't just study physics.
            <span className="hero-accent">
              Experience it.
            </span>
          </h1>

          <p>
            Discover the laws that shape our world
            through interactive experiments,
            visual explanations, and meaningful practice.
          </p>

          <button
            className="primary-button"
            onClick={() => setPage('explore')}
          >
            Launch physics lab
            <ArrowUpRight size={18} />
          </button>
        </div>

        <ForcesVisual />

      </section>

      <section className="laboratory">

        <span className="eyebrow">
          YOUR PHYSICS LABORATORY
        </span>

        <h2>Learn by doing.</h2>

        <button
          className="topic-card"
          onClick={() => setPage('explore')}
        >
          <MoveRight size={26} />

          <div className="topic-info">
            <h3>Forces & Newton's Laws</h3>
            <p>Explore mass, force, and acceleration.</p>
          </div>

          <span className="availability">
            Available now
          </span>

          <ArrowUpRight size={18} />
        </button>

        <div className="topic-card upcoming">
          <ArrowUpRight size={26} />

          <div className="topic-info">
            <h3>Kinematics</h3>
            <p>Discover the mathematics of motion.</p>
          </div>

          <span className="coming-soon">
            Coming soon
          </span>
        </div>

        <div className="topic-card upcoming">
          <Zap size={26} />

          <div className="topic-info">
            <h3>Work & Energy</h3>
            <p>Discover how energy transforms.</p>
          </div>

          <span className="coming-soon">
            Coming soon
          </span>
        </div>

      </section>

    </main>
  )
}

export default Home
