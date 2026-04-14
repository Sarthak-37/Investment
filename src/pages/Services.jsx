import ServicesGrid from "../components/Service/ServicesGrid.jsx";
import ServicesHeroCTA from "../components/Service/ServicesHeroCTA.jsx";    
import ContactCard from "../components/Service/ContactCard.jsx";
import ServiceStackedCards from "../components/Service/ServiceStackedCards.jsx";
function Services() {
  return (
    <>
    <ServicesHeroCTA />
    <ServiceStackedCards />
    {/* <ServicesGrid/> */}
    <ContactCard/>
    </>
  )
}
export default Services