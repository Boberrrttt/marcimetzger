import Footer from './components/Footer'
import Navbar from './components/Navbar'
import GetItSoldSection from './sections/GetItSoldSection'
import HeroSection from './sections/HeroSection'
import MapSection from './sections/MapSection'
import RealtorInfoSection from './sections/RealtorInfoSection'
import ServicesSection from './sections/ServicesSection'

function App() {

  return (
    <>
      <Navbar/>
      <HeroSection/>
      <RealtorInfoSection/>
      <GetItSoldSection/>
      <ServicesSection/>
      <MapSection/>
      <Footer/>
    </>
  )
}

export default App
