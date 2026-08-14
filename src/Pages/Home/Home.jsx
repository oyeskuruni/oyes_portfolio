
import Hero from "../../components/Home/Hero";
import HomeServicesSection from "./HomeServicesSection";
import TestimonialsSection from './TestimonialsSection';
import AIAssistantSection from './AIAssistantSection';
import ContactSection from "./ContactSection";



const Home = () => {
    return (
        <>
            <Hero />
            <HomeServicesSection />
            <TestimonialsSection />
            <AIAssistantSection />
            <ContactSection />
        </>
    );
};

export default Home;