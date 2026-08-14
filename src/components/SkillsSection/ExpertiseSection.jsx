import React from 'react';
import { motion } from 'framer-motion';

// --- DATA FOR EXPERTISE CARDS ---
const expertiseData = [
    {
        id: 1,
        value: "65+",
        highlight: "Clients",
        description: "Successfully delivered results for clients worldwide",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <circle cx="12" cy="12" r="6"></circle>
                <circle cx="12" cy="12" r="2"></circle>
            </svg>
        )
    },
    {
        id: 2,
        value: "30+",
        highlight: "Countries",
        description: "Global reach across multiple continents",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
        )
    },
    {
        id: 3,
        value: "3+",
        highlight: "Years",
        description: "Professional experience since 2023",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline>
                <polyline points="16 7 22 7 22 13"></polyline>
            </svg>
        )
    },
    {
        id: 4,
        value: "AI-Driven",
        highlight: null, // This specific card doesn't have the blue sub-highlight in the design
        description: "Leveraging AI for smarter marketing strategies",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z"></path>
                <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z"></path>
            </svg>
        )
    }
];

const ExpertiseSection = () => {
    // Animation Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.2 }
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
    };

    return (
        <section className="py-24 bg-base-100 text-base-content transition-colors duration-300 w-full">
            <div className="max-w-7xl mx-auto px-6">

                {/* Header Content */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center max-w-3xl mx-auto flex flex-col items-center space-y-5 mb-16"
                >
                    {/* Top Badge */}
                    <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#052e16] text-[#34d399] text-xs font-semibold tracking-wide border border-[#064e3b]">
                        Skills & Certifications
                    </div>

                    {/* Main Heading */}
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                        My Expertise & <span className="text-info">Achievements</span>
                    </h2>

                    {/* Subheading */}
                    <p className="text-base-content/70 text-base md:text-lg leading-relaxed">
                        Continuously learning and growing in the ever-evolving digital marketing landscape. Here are my skills, certifications, and achievements.
                    </p>
                </motion.div>

                {/* Expertise Cards Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full"
                >
                    {expertiseData.map((item) => (
                        <motion.div
                            key={item.id}
                            variants={itemVariants}
                            className="bg-base-200 border border-base-300 rounded-2xl p-8 flex flex-col items-center justify-center text-center shadow-lg shadow-base-300/5 hover:-translate-y-1 hover:border-info/30 hover:shadow-xl transition-all duration-300 group"
                        >
                            {/* Icon */}
                            <div className="text-blue-500 mb-5 group-hover:scale-110 transition-transform duration-300">
                                {item.icon}
                            </div>

                            {/* Value / Main Title */}
                            <h3 className="text-2xl font-bold text-base-content mb-1">
                                {item.value}
                            </h3>

                            {/* Highlight Label (Conditional based on design) */}
                            {item.highlight && (
                                <p className="text-sm font-semibold text-blue-500 mb-2">
                                    {item.highlight}
                                </p>
                            )}

                            {/* Description */}
                            <p className={`text-sm font-medium text-base-content/60 leading-relaxed ${!item.highlight ? 'mt-2' : ''}`}>
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>

            </div>
        </section>
    );
};

export default ExpertiseSection;