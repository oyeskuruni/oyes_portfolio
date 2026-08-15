import React from 'react';
import { motion } from 'framer-motion';

const PrivacyPolicyHeader = () => {
    return (
        <section className="w-full flex flex-col items-center justify-center pt-32 pb-16 bg-base-100 text-center px-6 transition-colors duration-300">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="flex flex-col items-center gap-5"
            >

                {/* Top Badge / Pill */}
                <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-500 text-xs md:text-sm font-medium">
                    {/* Shield Icon */}
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                    </svg>
                    Privacy Policy
                </div>

                {/* Main Title */}
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-base-content tracking-tight">
                    Privacy Policy
                </h1>

                {/* Subtitle */}
                <p className="text-base-content/60 text-sm md:text-base font-medium max-w-lg">
                    Oyes Kuruni – Digital Marketing Portfolio
                </p>

            </motion.div>
        </section>
    );
};

export default PrivacyPolicyHeader;