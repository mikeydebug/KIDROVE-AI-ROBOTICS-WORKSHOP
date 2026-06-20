import Navbar from './components/Navbar'
import HeroSection from './components/sections/HeroSection'
import WorkshopDetails from './components/sections/WorkshopDetails'
import LearningOutcomes from './components/sections/LearningOutcomes'
import FAQSection from './components/sections/FAQSection'
import RegistrationForm from './components/sections/RegistrationForm'
import Footer from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-[#0B0F1E]">
      <Navbar />
      <main>
        <section id="hero" style={{ paddingTop: '72px' }}>
          <HeroSection />
        </section>
        <section
          id="details"
          className="py-24"
          style={{ background: '#0F1526' }}
        >
          <WorkshopDetails />
        </section>
        <section
          id="outcomes"
          className="py-24"
          style={{ background: '#0D1229' }}
        >
          <LearningOutcomes />
        </section>
        <section
          id="faq"
          className="py-24"
          style={{ background: '#0B0F1E' }}
        >
          <FAQSection />
        </section>
        <section
          id="register"
          className="py-24"
          style={{ background: 'linear-gradient(135deg, #0B0F1E 0%, #120B2E 50%, #0B0F1E 100%)' }}
        >
          <RegistrationForm />
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default App
