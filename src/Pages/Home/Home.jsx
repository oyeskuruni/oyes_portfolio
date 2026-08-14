
import Hero from "../../components/Home/Hero";
import HomeServicesSection from "./HomeServicesSection";
import TestimonialsSection from './TestimonialsSection';
import AIAssistantSection from './AIAssistantSection';
import ContactSection from "./ContactSection";
import ScrollIndicator from "./ScrollIndicator";



const Home = () => {
    return (
        <>
            <Hero />
            <ScrollIndicator />
            <HomeServicesSection />
            <TestimonialsSection />
            <AIAssistantSection />
            <ContactSection />
        </>
    );
};

export default Home;