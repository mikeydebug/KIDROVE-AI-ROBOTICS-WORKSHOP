import { useEffect } from 'react'
import { motion } from 'framer-motion'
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
        <section id="hero"><HeroSection /></section>
        <section id="details"><WorkshopDetails /></section>
        <section id="outcomes"><LearningOutcomes /></section>
        <section id="faq"><FAQSection /></section>
        <section id="register"><RegistrationForm /></section>
      </main>
      <Footer />
    </div>
  )
}

export default App
