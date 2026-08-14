import React from 'react';
import { motion } from 'framer-motion';

const AboutSection = () => {
    // Animation Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
    };

    const itemLeft = {
        hidden: { opacity: 0, x: -30 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
    };

    const itemRight = {
        hidden: { opacity: 0, x: 30 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
    };

    return (
        <section className="py-24 bg-base-100 text-base-content overflow-hidden relative transition-colors duration-300">

            {/* Subtle Background Glows */}
            <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-info/5 rounded-full blur-[120px] pointer-events-none -translate-x-1/2"></div>

            <div className="max-w-6xl mx-auto px-6 relative z-10">

                {/* Header Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16 space-y-4"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-info/30 bg-info/10 text-info text-xs font-bold uppercase tracking-wider">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                            <circle cx="12" cy="7" r="4"></circle>
                        </svg>
                        About Me
                    </div>

                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                        About <span className="text-info">Oyes Kuruni</span> — Digital <br className="hidden md:block" /> Marketing Expert
                    </h2>

                    <p className="text-base-content/60 text-lg">
                        <span className="text-info">OK</span> Digital Marketer & Growth Strategist
                    </p>
                </motion.div>

                {/* Two-Column Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

                    {/* LEFT COLUMN: Image & Stats */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        {/* Image Container */}
                        <motion.div variants={itemLeft} className="relative rounded-2xl overflow-hidden shadow-2xl shadow-info/10 border border-base-300 bg-base-200 aspect-[4/5] max-w-[420px] mx-auto lg:mx-0">
                            <div className="absolute inset-0 bg-gradient-to-t from-base-300/50 to-transparent mix-blend-overlay z-10 pointer-events-none"></div>
                            <img
                                src="https://scontent.fdac23-1.fna.fbcdn.net/v/t39.30808-1/728094415_1039600805244166_266088692980770029_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x2021&ctp=s200x200&_nc_cat=106&ccb=1-7&_nc_sid=1d2534&_nc_eui2=AeG_gLyh6xy5wUL7lsHW7C6CXMweZ4S7JjhczB5nhLsmOA16n503pDpx_iS5Z2PROL2_AJvazuIEZjwxByEqBcoq&_nc_ohc=yeBOQqrSexYQ7kNvwHCH_DC&_nc_oc=Adoj4jw441zAbmvpPB00gXzinAt4FvAuiVoBPL1ng9vtKPXrck-F15KusLKsQs6v7LA&_nc_zt=24&_nc_ht=scontent.fdac23-1.fna&_nc_gid=H57PN5z04GXscTei3VxRNA&_nc_ss=7b2a8&oh=00_AQEVsBtfsDLmuWeGup6-F9bMGnKUEaf7A75fdUZmRFWRRg&oe=6A844D5C" // Note: Reusing the hero image name as it appears to be the same portrait style
                                alt="Oyes Kuruni"
                                className="w-full h-full object-cover object-center"
                            />
                        </motion.div>

                        {/* Stats Row */}
                        <motion.div variants={itemLeft} className="grid grid-cols-3 gap-4 max-w-[420px] mx-auto lg:mx-0">
                            {/* Stat 1 */}
                            <div className="bg-base-200 border border-base-300 rounded-xl p-4 flex flex-col items-center justify-center text-center hover:border-info/50 transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-info mb-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                                <span className="text-xl font-bold text-info">65+</span>
                                <span className="text-xs text-base-content/60 font-medium mt-1">Clients</span>
                            </div>

                            {/* Stat 2 */}
                            <div className="bg-base-200 border border-base-300 rounded-xl p-4 flex flex-col items-center justify-center text-center hover:border-info/50 transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-info mb-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
                                <span className="text-xl font-bold text-info">30+</span>
                                <span className="text-xs text-base-content/60 font-medium mt-1">Countries</span>
                            </div>

                            {/* Stat 3 */}
                            <div className="bg-base-200 border border-base-300 rounded-xl p-4 flex flex-col items-center justify-center text-center hover:border-info/50 transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-info mb-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                                <span className="text-xl font-bold text-info">2026</span>
                                <span className="text-xs text-base-content/60 font-medium mt-1">Since</span>
                            </div>
                        </motion.div>
                    </motion.div>

                    {/* RIGHT COLUMN: Content */}
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={itemRight}
                        className="flex flex-col space-y-6 text-base-content/80 pt-4"
                    >
                        <h3 className="text-2xl md:text-3xl font-bold text-base-content">
                            Hi, I'm Oyes Kuruni
                        </h3>

                        <p className="leading-relaxed">
                            I'm a digital marketer with a passion for helping businesses grow online.
                        </p>

                        <p className="leading-relaxed">
                            I specialize in social media marketing, SEO, and content strategy.
                        </p>

                        <p className="leading-relaxed">
                            With over 7 years of experience, I've helped numerous clients achieve their marketing goals and increase their online presence.
                        </p>

                        <p className="leading-relaxed">
                            Whether you're a small business or a large enterprise, I'm here to help you succeed online.
                        </p>

                        {/* Warning / Quote Box */}
                        <div className="mt-4 p-5 rounded-xl border border-warning/20 bg-warning/5 flex gap-3 text-sm italic">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-warning shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
                                <line x1="12" y1="9" x2="12" y2="13"></line>
                                <line x1="12" y1="17" x2="12.01" y2="17"></line>
                            </svg>
                            <p className="text-base-content/70">
                                <span className="font-bold text-base-content/90">"Success is a journey, not a destination." - John Wooden</span>
                            </p>
                        </div>

                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default AboutSection;