import './App.css'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import About from './components/About'
import Attractions from './components/Attractions'
import Accommodation from './components/Accommodation'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <About />
      <Attractions />
      <Accommodation />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
