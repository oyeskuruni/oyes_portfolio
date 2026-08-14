import React from 'react';
import { motion } from 'framer-motion';

const AgencySection = () => {
    // Animation Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
    };

    return (
        <section className="py-24 bg-base-100 text-base-content overflow-hidden relative transition-colors duration-300 flex flex-col items-center">

            {/* Background Glows */}
            <div className="absolute top-40 left-1/2 w-96 h-96 bg-info/10 rounded-full blur-[100px] pointer-events-none -translate-x-1/2 z-0"></div>

            <div className="max-w-5xl w-full px-6 relative z-10 flex flex-col items-center">

                {/* Header Elements */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="flex flex-col items-center text-center space-y-5 mb-10"
                >
                    {/* Circular Glowing Logo */}
                    <div className="w-32 h-32 rounded-full bg-white flex flex-col items-center justify-center shadow-[0_0_40px_rgba(var(--in),0.3)] border-[6px] border-base-200 p-2 relative">
                        <div className="text-4xl font-black italic flex items-center tracking-tighter">
                            <span className="text-slate-800">O</span>
                            <span className="text-info">K</span>
                        </div>
                        <div className="text-[9px] font-bold text-slate-800 leading-tight uppercase mt-1">
                            Oyes Creative
                        </div>
                        <div className="text-[5px] font-bold text-orange-500 uppercase mt-0.5">
                            The Agency
                        </div>
                        <div className="text-[5px] font-bold text-info uppercase">
                            Digital Marketer
                        </div>
                    </div>

                    {/* Badge */}
                    <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-info/30 bg-info/10 text-info text-xs font-bold uppercase tracking-wider">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                        </svg>
                        The Agency
                    </div>

                    {/* Heading */}
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                        About <span className="text-info">Oyes Creative</span>
                    </h2>
                </motion.div>

                {/* Main Agency Card */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="w-full bg-base-200 border border-base-300 rounded-3xl p-8 md:p-12 shadow-2xl shadow-base-300/10 flex flex-col items-center"
                >

                    {/* Top Row: Founder Info & Mission */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full mb-10">
                        {/* Left: Founder */}
                        <motion.div variants={itemVariants} className="flex flex-col justify-center">
                            <span className="text-info text-[10px] font-bold uppercase tracking-widest mb-2">Founded By</span>
                            <h3 className="text-2xl font-bold mb-3">Oyes Creative</h3>
                            <p className="text-base-content/60 text-sm leading-relaxed max-w-sm">
                                Founder & Lead Strategist of Oyes Creative — a performance marketing agency built on the foundation of data-driven decisions and measurable results.
                            </p>
                        </motion.div>

                        {/* Right: Mission Box */}
                        <motion.div variants={itemVariants} className="bg-base-100 border border-base-300 rounded-2xl p-6 shadow-sm">
                            <div className="flex items-center gap-2 mb-3">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-info" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle>
                                </svg>
                                <h4 className="font-bold text-sm">Our Mission</h4>
                            </div>
                            <p className="text-base-content/70 text-sm leading-relaxed">
                                To help businesses grow through strategic advertising, advanced tracking systems, and marketing automation — not empty promises.
                            </p>
                        </motion.div>
                    </div>

                    {/* Middle Paragraph */}
                    <motion.div variants={itemVariants} className="text-center max-w-3xl mb-10">
                        <p className="text-base-content/80 text-sm md:text-[15px] leading-relaxed">
                            Oyes Creative is a specialized digital marketing agency with a team of <strong className="text-base-content font-bold">5-7+ experienced marketing professionals</strong>. We focus on what actually works: paid advertising, conversion tracking, and scalable automation systems.
                        </p>
                    </motion.div>

                    {/* Three Feature Cards */}
                    <motion.div variants={containerVariants} className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full mb-10">

                        {/* Feature 1 */}
                        <motion.div variants={itemVariants} className="bg-base-100 border border-base-300 rounded-2xl p-6 flex flex-col items-center text-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-info mb-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline>
                            </svg>
                            <h5 className="font-bold text-sm mb-1.5">No Fake Promises</h5>
                            <p className="text-xs text-base-content/60 leading-relaxed">Only realistic expectations and transparent communication</p>
                        </motion.div>

                        {/* Feature 2 */}
                        <motion.div variants={itemVariants} className="bg-base-100 border border-base-300 rounded-2xl p-6 flex flex-col items-center text-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-info mb-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line>
                            </svg>
                            <h5 className="font-bold text-sm mb-1.5">Data-First Approach</h5>
                            <p className="text-xs text-base-content/60 leading-relaxed">Every decision backed by analytics and insights</p>
                        </motion.div>

                        {/* Feature 3 */}
                        <motion.div variants={itemVariants} className="bg-base-100 border border-base-300 rounded-2xl p-6 flex flex-col items-center text-center">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-info mb-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                            </svg>
                            <h5 className="font-bold text-sm mb-1.5">Expert Team</h5>
                            <p className="text-xs text-base-content/60 leading-relaxed">Specialists in ads, tracking & automation</p>
                        </motion.div>

                    </motion.div>

                    {/* Bottom Badges */}
                    <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-3 mb-10">
                        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-base-300/30 border border-base-300 text-xs font-medium text-base-content/70">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 text-info" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle></svg>
                            5-7+ Marketing Experts
                        </div>
                        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-base-300/30 border border-base-300 text-xs font-medium text-base-content/70">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 text-info" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
                            Global Client Base
                        </div>
                        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-base-300/30 border border-base-300 text-xs font-medium text-base-content/70">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 text-info" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>
                            Results-Focused
                        </div>
                    </motion.div>

                    {/* CTA Button */}
                    <motion.button
                        variants={itemVariants}
                        className="btn border-none bg-gradient-to-r from-blue-600 to-info text-white rounded-full px-10 capitalize font-bold shadow-lg shadow-info/30 hover:scale-105 transition-transform"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                        </svg>
                        Join Team Creative
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 ml-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                        </svg>
                    </motion.button>

                </motion.div>
            </div>
        </section>
    );
};

export default AgencySection;