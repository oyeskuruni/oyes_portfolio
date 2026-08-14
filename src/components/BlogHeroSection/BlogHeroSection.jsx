import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const BlogHeroSection = () => {
    // --- TYPEWRITER EFFECT LOGIC ---
    const phrases = [
        "Optimizing Facebook Ads",
        "Scaling Google Campaigns",
        "Advanced Tracking Setup",
        "AI-Driven Marketing"
    ];
    const [index, setIndex] = useState(0);
    const [subIndex, setSubIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const timeoutSpeed = isDeleting ? 50 : 100;

        // Pause at the end of a phrase before deleting
        if (subIndex === phrases[index].length + 1 && !isDeleting) {
            setTimeout(() => setIsDeleting(true), 1500);
            return;
        }

        // Move to the next phrase after deleting
        if (subIndex === 0 && isDeleting) {
            setIsDeleting(false);
            setIndex((prev) => (prev + 1) % phrases.length);
            return;
        }

        const timeout = setTimeout(() => {
            setSubIndex((prev) => prev + (isDeleting ? -1 : 1));
        }, timeoutSpeed);

        return () => clearTimeout(timeout);
    }, [subIndex, index, isDeleting, phrases]);

    return (
        <section className="relative w-full min-h-[60vh] flex flex-col items-center justify-center bg-base-100 text-base-content overflow-hidden px-6 pt-24 pb-12 transition-colors duration-300">

            {/* Subtle Background Glow (Optional, to match the dark aesthetic) */}
            <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-blue-900/5 rounded-full blur-[150px] pointer-events-none -translate-x-1/2 -translate-y-1/2 z-0"></div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative z-10 flex flex-col items-center text-center space-y-8 max-w-4xl mx-auto"
            >

                {/* Main Gradient Typography */}
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.1]">
                    <span className="bg-gradient-to-br from-[#F2C94C] to-[#F2994A] bg-clip-text text-transparent">Oyes </span>
                    <span className="bg-gradient-to-br from-[#E0E7FF] to-[#93A5CF] bg-clip-text text-transparent">Creative</span>
                    <br />
                    <span className="bg-gradient-to-r from-[#93A5CF] via-[#D1D5DB] to-[#F2C94C] bg-clip-text text-transparent">
                        Blog
                    </span>
                </h1>

                {/* Typing Effect Subtitle */}
                <div className="text-lg md:text-xl font-medium text-base-content/80 h-8">
                    Expert Solutions for: <span className="text-teal-400 font-semibold">{phrases[index].substring(0, subIndex)}</span>
                    <motion.span
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ repeat: Infinity, duration: 0.8 }}
                        className="text-teal-400 font-light"
                    >
                        |
                    </motion.span>
                </div>

                {/* Description */}
                <p className="text-base-content/50 text-sm md:text-base max-w-md mx-auto">
                    Insights, strategies, and tactical wisdom for the modern marketer
                </p>

                {/* Bouncing Scroll Down Arrow */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1, y: [0, 10, 0] }}
                    transition={{ delay: 1, repeat: Infinity, duration: 2, ease: "easeInOut" }}
                    className="pt-8 text-base-content/30"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                </motion.div>

            </motion.div>
        </section>
    );
};

export default BlogHeroSection;