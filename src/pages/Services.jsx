import ServicesGrid from "../components/Service/ServicesGrid.jsx";
import ServicesHeroCTA from "../components/Service/ServicesHeroCTA.jsx";    
import ServicesValueProp from "../components/Service/ServicesValueProp.jsx";
import ContactCard from "../components/Service/ContactCard.jsx";
function Services() {
  return (
    <>
    <ServicesHeroCTA />
    <ServicesValueProp/>
    <ServicesGrid/>
    <ContactCard/>
    </>
  )
}
export default Services