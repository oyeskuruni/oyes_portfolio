import React from 'react';
import { motion } from 'framer-motion';

const HireMeCTASection = () => {
    return (
        <section className="py-12 md:py-24 bg-base-100 text-base-content flex justify-center px-6 transition-colors duration-300">

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="w-full max-w-5xl bg-base-200 border border-base-300 rounded-[2rem] p-10 md:p-16 flex flex-col items-center text-center shadow-xl shadow-base-300/10"
            >

                {/* Heading */}
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                    Let's Work <span className="text-info">Together</span>
                </h2>

                {/* Subheading */}
                <p className="text-base-content/70 text-sm md:text-base max-w-xl mx-auto mb-8">
                    Ready to leverage my skills for your business growth? Get in touch today!
                </p>

                {/* Action Button */}
                <button
                    onClick={() => {
                        // Add your routing or scroll logic here, e.g., scroll to contact form
                        console.log("Navigate to Hire Me / Contact Form");
                    }}
                    className="btn border-none bg-gradient-to-r from-blue-500 to-emerald-400 text-white rounded-xl px-10 capitalize font-bold text-base shadow-lg shadow-blue-500/20 hover:scale-105 transition-transform"
                >
                    Hire Me Now
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                </button>

            </motion.div>

        </section>
    );
};

export default HireMeCTASection;