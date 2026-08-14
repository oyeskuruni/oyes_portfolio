import Container from "../../components/common/Container";
import SectionTitle from "../../components/common/SectionTitle";
import ContactForm from "../../components/contact/ContactForm";
import ContactInfo from "../../components/contact/ContactInfo";

const ContactPage = () => {
    return (
        <section className="min-h-screen pt-32 pb-24">
            <Container>
                <SectionTitle
                    eyebrow="Contact"
                    title="Let's Work Together"
                    description="Have a project, business, or SEO challenge? Tell me about it."
                />

                <div className="mt-16 grid gap-12 lg:grid-cols-5">
                    <div className="lg:col-span-2">
                        <ContactInfo />
                    </div>

                    <div className="lg:col-span-3">
                        <ContactForm />
                    </div>
                </div>
            </Container>
        </section>
    );
};

export default ContactPage;