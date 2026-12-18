import { ThemeProvider } from './contexts/ThemeContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import FeaturedImage from './components/FeaturedImage'
import Events from './components/Events'
import Team from './components/Team'
import SocialLinks from './components/SocialLinks'
import Support from './components/Support'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { fetchPage, useVunoraEditScope, VunoraSections } from './lib/vunora'

function App() {
  const { data: cmsPage } = fetchPage('app')
  useVunoraEditScope(cmsPage, "src/App.jsx")
  const sections = {
    navbar: (f) => (
      /* vunora-anchor: themeprovider[0]/div[0]/navbar[0] */
      <Navbar />
    ),
    hero: (f) => (
      /* vunora-anchor: themeprovider[0]/div[0]/hero[0] */
      <Hero />
    ),
    about: (f) => (
      /* vunora-anchor: themeprovider[0]/div[0]/about[0] */
      <About />
    ),
    featured_image: (f) => (
      /* vunora-anchor: themeprovider[0]/div[0]/featuredimage[0] */
      <FeaturedImage />
    ),
    events: (f) => (
      /* vunora-anchor: themeprovider[0]/div[0]/events[0] */
      <Events />
    ),
    team: (f) => (
      /* vunora-anchor: themeprovider[0]/div[0]/team[0] */
      <Team />
    ),
    social_links: (f) => (
      /* vunora-anchor: themeprovider[0]/div[0]/sociallinks[0] */
      <SocialLinks />
    ),
    support: (f) => (
      /* vunora-anchor: themeprovider[0]/div[0]/support[0] */
      <Support />
    ),
    contact: (f) => (
      /* vunora-anchor: themeprovider[0]/div[0]/contact[0] */
      <Contact />
    ),
    footer: (f) => (
      /* vunora-anchor: themeprovider[0]/div[0]/footer[0] */
      <Footer />
    ),
  }
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300 overflow-x-hidden">
        <VunoraSections page={cmsPage} sections={sections} fallback={['navbar', 'hero', 'about', 'featured_image', 'events', 'team', 'social_links', 'support', 'contact', 'footer']} />
      </div>
    </ThemeProvider>
  )
}

export default App
