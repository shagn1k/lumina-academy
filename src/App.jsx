import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Courses from './components/Courses.jsx'
import Stats from './components/Stats.jsx'
import Categories from './components/Categories.jsx'
import Pricing from './components/Pricing.jsx'
import Mentors from './components/Mentors.jsx'
import Testimonials from './components/Testimonials.jsx'
import FAQ from './components/FAQ.jsx'
import Newsletter from './components/Newsletter.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Courses />
        <Stats />
        <Categories />
        <Pricing />
        <Mentors />
        <Testimonials />
        <FAQ />
        <Newsletter />
      </main>
      <Footer />
    </>
  )
}

export default App
