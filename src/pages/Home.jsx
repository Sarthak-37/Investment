import HeroCarousel from "../components/Home/HeroCarousel"
import About from "../components/Home/About"
import Testimonials from "../components/Home/Testimonials"
import Statistics from "../components/Home/Statistics"
import ServiceShowcase from "../components/Service/ServiceShowCase"
import Contacts from "../components/Home/Contacts"
function Home() {
  return (
    <>
    <HeroCarousel/>
    <About/>
    <Statistics/>
    <ServiceShowcase/>
    <Testimonials/>
    <Contacts/>
    </>
  )
}
export default Home