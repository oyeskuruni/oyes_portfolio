import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

import Container from "../common/Container";

const CTA = () => {
    return (
        <section className="py-24">
            <Container>
                <div className="rounded-[2rem] bg-primary px-8 py-16 text-center text-primary-content md:px-16">
                    <h2 className="text-4xl font-black md:text-5xl">
                        Ready to Grow Your Business?
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-lg opacity-80">
                        Let's build a data-driven marketing strategy that turns
                        visibility into real business results.
                    </p>

                    <Link
                        to="/contact"
                        className="btn mt-8 rounded-full bg-base-100 px-8 text-base-content hover:bg-base-200"
                    >
                        Start a Conversation
                        <ArrowRight size={18} />
                    </Link>
                </div>
            </Container>
        </section>
    );
};

export default CTA;