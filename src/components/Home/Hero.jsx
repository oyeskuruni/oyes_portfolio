import React from 'react';
import { motion } from 'framer-motion';
import profile from '../../assets/oyes.jpeg';

const Hero = () => {
    // Animation Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
    };

    const floatingVariants = {
        float: { y: [0, -10, 0], transition: { duration: 3, repeat: Infinity, ease: "easeInOut" } },
        floatReverse: { y: [0, 10, 0], transition: { duration: 3.5, repeat: Infinity, ease: "easeInOut" } },
    };

    return (
        // bg-base-100 and text-base-content will automatically respond to your Navbar's ThemeToggle
        <div className="min-h-screen bg-base-100 flex items-center justify-center p-6 md:p-12 pt-28 font-sans text-base-content overflow-hidden relative transition-colors duration-300">

            {/* Background Glow effects */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <motion.div
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5 }}
                    className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px]"
                />
                <motion.div
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5, delay: 0.5 }}
                    className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[120px]"
                />
            </div>

            <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">

                {/* Left Column: Content */}
                <motion.div className="flex flex-col items-start space-y-6" variants={containerVariants} initial="hidden" animate="visible">

                    {/* Availability Badge */}
                    <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-base-300 bg-base-200 text-primary text-sm font-heading shadow-[0_0_8px_currentColor]">
                        <motion.span animate={{ opacity: [1, 0.5, 1] }} transition={{ duration: 2, repeat: Infinity }} className="w-2 h-2 rounded-full bg-success shadow-[0_0_8px_currentColor]" />
                        Available for Projects
                    </motion.div>

                    {/* Heading */}
                    <motion.div variants={itemVariants} className="space-y-2">
                        <h3 className="text-base-content/70 text-lg font-heading">Hi, I'm</h3>
                        <h1 className="text-5xl md:text-6xl font-heading tracking-tight">
                            Oyes Kuruni
                        </h1>
                        <h2 className="text-2xl md:text-3xl font-heading font-semibold text-primary">
                            Google Business Profile & Ads Specialist
                        </h2>
                    </motion.div>

                    {/* Descriptions */}
                    <motion.div variants={itemVariants} className="space-y-4">
                        <p className="text-base-content/80 text-lg leading-relaxed">
                            Transform Your Business with <span className="text-primary font-semibold">Google Business Profiles</span> & <span className="text-primary font-semibold"><br className="hidden md:block" /> Google Ads</span>
                        </p>
                        <p className="text-base-content/60 text-sm md:text-base max-w-lg leading-relaxed">
                            I help businesses grow their online presence and drive more leads through effective Google Business Profile optimization and targeted Google Ads campaigns. Let's work together to achieve your business goals!
                        </p>
                    </motion.div>

                    {/* Buttons */}
                    <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 pt-4">
                        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="btn btn-primary rounded-xl px-8 capitalize font-semibold shadow-lg shadow-primary/20">
                            Let's Work Together
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </motion.button>
                        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="btn btn-outline border-base-300 text-base-content hover:bg-base-200 hover:border-primary rounded-xl px-8 capitalize font-semibold bg-transparent">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            View My Services
                        </motion.button>
                    </motion.div>

                    {/* Stats Section */}
                    <motion.div variants={containerVariants} className="grid grid-cols-3 gap-8 pt-8 w-full">
                        <motion.div variants={itemVariants} className="flex flex-col space-y-1">
                            <div className="flex items-center gap-2 text-2xl font-bold">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-primary" viewBox="0 0 20 20" fill="currentColor">
                                    <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                                </svg>
                                65+
                            </div>
                            <span className="text-base-content/60 text-sm">Happy Clients</span>
                        </motion.div>

                        <motion.div variants={itemVariants} className="flex flex-col space-y-1">
                            <div className="flex items-center gap-2 text-2xl font-bold">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-primary" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM4.332 8.027a6.012 6.012 0 011.912-2.706C6.512 5.73 6.974 6 7.5 6A1.5 1.5 0 019 7.5V8a2 2 0 004 0 2 2 0 011.523-1.943A5.977 5.977 0 0116 10c0 .34-.028.675-.083 1H15a2 2 0 00-2 2v2.197A5.973 5.973 0 0110 16v-2a2 2 0 00-2-2 2 2 0 01-2-2 2 2 0 00-1.668-1.973z" clipRule="evenodd" />
                                </svg>
                                5+
                            </div>
                            <span className="text-base-content/60 text-sm">Countries</span>
                        </motion.div>

                        <motion.div variants={itemVariants} className="flex flex-col space-y-1">
                            <div className="flex items-center gap-2 text-2xl font-bold">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-primary" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                                </svg>
                                3+
                            </div>
                            <span className="text-base-content/60 text-sm">Years Experience</span>
                        </motion.div>
                    </motion.div>
                </motion.div>

                {/* Right Column: Image */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, x: 30 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                    className="relative flex justify-center lg:justify-end mt-8 lg:mt-0"
                >
                    <div className="relative w-full max-w-[400px] aspect-[4/5] rounded-3xl p-1 bg-gradient-to-br from-primary via-transparent to-secondary shadow-[0_0_40px_rgba(var(--p),0.15)]">
                        <div className="w-full h-full bg-base-200 rounded-[22px] overflow-hidden">
                            <img src={profile} alt="Hero Image" className="w-full h-full object-cover" />
                        </div>

                        <motion.div variants={floatingVariants} animate="float" className="absolute -top-4 -right-4 md:-right-8 bg-base-100 border border-base-300 px-4 py-2 rounded-xl flex items-center gap-2 shadow-xl z-20">
                            <div className="bg-base-200 rounded px-1 flex items-end h-4 space-x-[2px] pb-[2px]">
                                <motion.div animate={{ height: ["6px", "10px", "6px"] }} transition={{ duration: 1.5, repeat: Infinity }} className="w-[3px] bg-error rounded-sm"></motion.div>
                                <motion.div animate={{ height: ["10px", "5px", "10px"] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }} className="w-[3px] bg-primary rounded-sm"></motion.div>
                                <motion.div animate={{ height: ["8px", "12px", "8px"] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.4 }} className="w-[3px] bg-secondary rounded-sm"></motion.div>
                            </div>
                            <span className="text-secondary font-semibold text-sm">Creative</span>
                        </motion.div>

                        <motion.div variants={floatingVariants} animate="floatReverse" className="absolute -bottom-4 right-8 bg-base-100 border border-base-300 px-4 py-2 rounded-xl flex items-center gap-2 shadow-xl z-20">
                            <span className="text-primary text-lg">🚀</span>
                            <span className="text-primary font-semibold text-sm">Innovative</span>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Hero;