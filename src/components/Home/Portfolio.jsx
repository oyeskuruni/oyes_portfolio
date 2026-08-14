import { Link } from "react-router";

import Container from "../common/Container";
import SectionTitle from "../common/SectionTitle";
import { projects } from "../../data/projects";


const Portfolio = () => {
    return (
        <section id="portfolio" className="scroll-mt-24 bg-base-200 py-24 lg:py-32">
            <Container>
                <SectionTitle
                    eyebrow="Portfolio"
                    title="Selected Projects & Results"
                    description="A selection of digital marketing and SEO projects focused on measurable business outcomes."
                />

                <div className="mt-16 grid gap-8 md:grid-cols-2">
                    {projects.slice(0, 4).map((project) => (
                        <article
                            key={project.id}
                            className="overflow-hidden rounded-3xl border border-base-300 bg-base-100 transition hover:-translate-y-2 hover:shadow-xl"
                        >
                            <div className="aspect-video bg-base-300">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="h-full w-full object-cover"
                                />
                            </div>

                            <div className="p-7">
                                <span className="badge badge-primary">
                                    {project.category}
                                </span>

                                <h3 className="mt-4 text-2xl font-bold">
                                    {project.title}
                                </h3>

                                <p className="mt-3 text-base-content/60">
                                    {project.description}
                                </p>

                                <p className="mt-5 font-bold text-primary">
                                    {project.result}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <Link
                        to="/portfolio"
                        className="btn btn-primary rounded-full"
                    >
                        View All Projects
                    </Link>
                </div>
            </Container>
        </section>
    );
};

export default Portfolio;