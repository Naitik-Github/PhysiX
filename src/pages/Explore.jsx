
import { ArrowLeft } from 'lucide-react'
import ForceCalculator from '../simulations/forces/ForceCalculator'

function Explore({ setPage }) {
  return (
    <main className="main-content lab-page">

      <button
        className="back-button"
        onClick={() => setPage('home')}
      >
        <ArrowLeft size={18} />
        Back to home
      </button>

      <span className="eyebrow">
        PHYSICS LAB / DYNAMICS
      </span>

      <h1>Forces & Newton's Laws</h1>

      <p className="page-description">
        Investigate how mass and net force
        affect the acceleration of an object.
      </p>

      <div className="experiment">
        <ForceCalculator />
      </div>

    </main>
  )
}

export default Explore
