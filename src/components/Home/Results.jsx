import Container from "../common/Container";

const Results = () => {
    const results = [
        ["150K+", "Organic Visitors"],
        ["3.8X", "Average ROI"],
        ["85+", "Keywords Ranked"],
        ["50+", "Projects Completed"],
    ];

    return (
        <section className="bg-primary py-20 text-primary-content">
            <Container>
                <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
                    {results.map(([number, label]) => (
                        <div key={label} className="text-center">
                            <p className="text-5xl font-black">
                                {number}
                            </p>

                            <p className="mt-3 opacity-80">
                                {label}
                            </p>
                        </div>
                    ))}
                </div>
            </Container>
        </section>
    );
};

export default Results;