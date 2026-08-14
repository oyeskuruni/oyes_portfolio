const SectionTitle = ({ eyebrow, title, description }) => {
    return (
        <div className="mx-auto max-w-3xl text-center">
            <p className="mb-3 font-semibold uppercase tracking-widest text-primary">
                {eyebrow}
            </p>

            <h2 className="text-4xl font-black leading-tight md:text-5xl">
                {title}
            </h2>

            {description && (
                <p className="mt-5 text-lg leading-8 text-base-content/60">
                    {description}
                </p>
            )}
        </div>
    );
};

export default SectionTitle;