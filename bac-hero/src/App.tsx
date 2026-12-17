import Ticker from './components/Ticker'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Reviews from './components/Reviews'
import './index.css'

function App() {
  return (
    <div className="w-full min-h-screen">
      <Ticker />
      <Navbar />
      <Hero />
      <Reviews />
    </div>
  )
}

export default App
