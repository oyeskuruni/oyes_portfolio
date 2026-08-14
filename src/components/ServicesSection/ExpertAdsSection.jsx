import React from 'react';
import { motion } from 'framer-motion';

const ExpertAdsSection = () => {
    // Animation Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15, delayChildren: 0.1 }
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
    };

    return (
        <section className="py-24 bg-base-100 text-base-content transition-colors duration-300 w-full flex justify-center relative overflow-hidden">

            {/* Optional: Subtle Background Glow */}
            <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-info/5 rounded-full blur-[150px] pointer-events-none -translate-x-1/2 -translate-y-1/2 z-0"></div>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                className="max-w-5xl w-full px-6 flex flex-col items-center text-center relative z-10"
            >

                {/* Top Badge */}
                <motion.div variants={itemVariants} className="mb-6">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-info/30 bg-info/5 text-info text-xs font-medium tracking-wide">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
                        </svg>
                        Premium Digital Marketing
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
                        </svg>
                    </div>
                </motion.div>

                {/* Main Heading */}
                <motion.h1 variants={itemVariants} className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
                    Grow Your Business <br className="hidden md:block" />
                    <span className="bg-gradient-to-r from-blue-500 to-teal-400 bg-clip-text text-transparent pb-2 inline-block">
                        With Expert Ads
                    </span>
                </motion.h1>

                {/* Subheading */}
                <motion.p variants={itemVariants} className="text-base-content/70 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed">
                    Data-driven advertising strategies that deliver measurable results.
                    From campaign setup to full-scale optimization.
                </motion.p>

                {/* CTA Buttons */}
                <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-4 w-full">
                    {/* Primary Button */}
                    <button className="btn border-none bg-gradient-to-r from-blue-500 to-teal-400 text-white rounded-xl px-8 shadow-lg shadow-blue-500/20 hover:scale-105 transition-transform capitalize text-base font-semibold">
                        Start a Project
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 ml-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    </button>

                    {/* Secondary Button */}
                    <button className="btn btn-outline border-base-300 text-base-content hover:bg-base-200 hover:border-info rounded-xl px-8 capitalize text-base font-semibold bg-base-100 hover:scale-105 transition-transform">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="3"></circle>
                            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                        </svg>
                        How We Work
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 ml-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    </button>
                </motion.div>

                {/* Stats Grid */}
                <motion.div variants={containerVariants} className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full mt-20">

                    {/* Stat 1 */}
                    <motion.div variants={itemVariants} className="bg-base-200 border border-base-300 rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:border-info/40 hover:shadow-lg transition-all duration-300 group">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-blue-500 mb-3 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                            <circle cx="9" cy="7" r="4"></circle>
                            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                        </svg>
                        <span className="text-2xl font-bold">150+</span>
                        <span className="text-xs text-base-content/60 font-medium mt-1">Clients Served</span>
                    </motion.div>

                    {/* Stat 2 */}
                    <motion.div variants={itemVariants} className="bg-base-200 border border-base-300 rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:border-info/40 hover:shadow-lg transition-all duration-300 group">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-blue-500 mb-3 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline>
                            <polyline points="16 7 22 7 22 13"></polyline>
                        </svg>
                        <span className="text-2xl font-bold">3x</span>
                        <span className="text-xs text-base-content/60 font-medium mt-1">Avg. ROAS</span>
                    </motion.div>

                    {/* Stat 3 */}
                    <motion.div variants={itemVariants} className="bg-base-200 border border-base-300 rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:border-info/40 hover:shadow-lg transition-all duration-300 group">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-blue-500 mb-3 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                        </svg>
                        <span className="text-2xl font-bold">4.9/5</span>
                        <span className="text-xs text-base-content/60 font-medium mt-1">Client Rating</span>
                    </motion.div>

                    {/* Stat 4 */}
                    <motion.div variants={itemVariants} className="bg-base-200 border border-base-300 rounded-2xl p-6 flex flex-col items-center justify-center text-center hover:border-info/40 hover:shadow-lg transition-all duration-300 group">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-blue-500 mb-3 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                        </svg>
                        <span className="text-2xl font-bold">100%</span>
                        <span className="text-xs text-base-content/60 font-medium mt-1">Satisfaction</span>
                    </motion.div>

                </motion.div>

            </motion.div>
        </section>
    );
};

export default ExpertAdsSection;