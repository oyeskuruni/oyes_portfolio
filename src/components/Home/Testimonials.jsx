import { Star } from "lucide-react";

import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";
import { testimonials } from "../../data/testimonials";

const Testimonials = () => {
    return (
        <section id="reviews" className="scroll-mt-24 py-24 lg:py-32">
            <Container>
                <SectionTitle
                    eyebrow="Client Reviews"
                    title="What Clients Say"
                    description="Real feedback from clients I've helped with digital marketing and SEO."
                />

                <div className="mt-16 grid gap-6 md:grid-cols-3">
                    {testimonials.map((review) => (
                        <article
                            key={review.id}
                            className="rounded-3xl border border-base-300 bg-base-100 p-8 shadow-sm"
                        >
                            <div className="flex gap-1">
                                {Array.from({ length: review.rating }).map((_, index) => (
                                    <Star
                                        key={index}
                                        size={18}
                                        fill="currentColor"
                                        className="text-warning"
                                    />
                                ))}
                            </div>

                            <p className="mt-6 leading-8 text-base-content/70">
                                "{review.text}"
                            </p>

                            <div className="mt-8">
                                <p className="font-bold">{review.name}</p>
                                <p className="text-sm text-base-content/50">
                                    {review.role}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </Container>
        </section>
    );
};

export default Testimonials;