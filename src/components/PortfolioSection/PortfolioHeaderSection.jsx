import React from 'react';
import { motion } from 'framer-motion';

// --- STATS DATA ---
const statsData = [
    {
        id: 1,
        value: "65+",
        label: "Projects Completed",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <circle cx="12" cy="12" r="6"></circle>
                <circle cx="12" cy="12" r="2"></circle>
            </svg>
        )
    },
    {
        id: 2,
        value: "340%",
        label: "Avg. ROAS Increase",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline>
                <polyline points="16 7 22 7 22 13"></polyline>
            </svg>
        )
    },
    {
        id: 3,
        value: "$2M+",
        label: "Revenue Generated",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="1" x2="12" y2="23"></line>
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
            </svg>
        )
    },
    {
        id: 4,
        value: "30+",
        label: "Countries Served",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                <polyline points="15 3 21 3 21 9"></polyline>
                <line x1="10" y1="14" x2="21" y2="3"></line>
            </svg>
        )
    }
];

const PortfolioHeaderSection = () => {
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
        <section className="py-24 bg-base-100 text-base-content transition-colors duration-300 w-full relative overflow-hidden">

            {/* Optional Subtle Background Glow */}
            <div className="absolute top-1/4 left-1/2 w-96 h-96 bg-info/5 rounded-full blur-[120px] pointer-events-none -translate-x-1/2 z-0"></div>

            <div className="max-w-6xl mx-auto px-6 relative z-10 flex flex-col items-center">

                {/* Header Content */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center max-w-3xl flex flex-col items-center space-y-5 mb-14"
                >
                    {/* Top Badge */}
                    <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-orange-500/20 bg-orange-500/10 text-orange-500 text-xs font-semibold tracking-wide">
                        My Work
                    </div>

                    {/* Main Heading */}
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                        Portfolio & <span className="text-info">Case Studies</span>
                    </h2>

                    {/* Subheading */}
                    <p className="text-base-content/60 text-base md:text-lg leading-relaxed">
                        Real results from real campaigns. Here are some of my best work samples that showcase the impact of data-driven digital marketing.
                    </p>
                </motion.div>

                {/* Stats Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full"
                >
                    {statsData.map((stat) => (
                        <motion.div
                            key={stat.id}
                            variants={itemVariants}
                            className="bg-base-200 border border-base-300 rounded-2xl p-8 flex flex-col items-center justify-center text-center shadow-lg shadow-base-300/5 hover:-translate-y-1 hover:border-info/30 hover:shadow-xl transition-all duration-300 group"
                        >
                            {/* Icon */}
                            <div className="text-blue-500 mb-4 group-hover:scale-110 transition-transform duration-300">
                                {stat.icon}
                            </div>

                            {/* Value */}
                            <h3 className="text-3xl md:text-4xl font-bold text-base-content mb-2">
                                {stat.value}
                            </h3>

                            {/* Label */}
                            <p className="text-sm font-medium text-base-content/60">
                                {stat.label}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>

            </div>
        </section>
    );
};

export default PortfolioHeaderSection;