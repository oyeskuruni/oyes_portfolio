import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router';

const CTASection = () => {
    return (
        <section className="py-24 bg-base-100 text-base-content transition-colors duration-300 w-full flex justify-center border-t border-base-300/50">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="max-w-3xl w-full px-6 flex flex-col items-center text-center space-y-6"
            >
                {/* Heading */}
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                    Ready to <span className="text-info">Transform</span> Your Business?
                </h2>

                {/* Subheading */}
                <p className="text-base-content/70 text-sm md:text-base max-w-2xl">
                    Let's work together to bring your business to the next level.
                </p>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center justify-center gap-4 pt-4 w-full">

                    {/* WhatsApp Button */}
                    <a
                        href="https://wa.me/8801749392608?text=I'm%20interested%20in%20your%20services.%20Can%20you%20provide%20a%20quote?"
                        target="_blank"
                        rel="noreferrer"
                        className="btn border-none bg-gradient-to-r from-info to-success text-white rounded-xl px-8 capitalize font-semibold shadow-lg shadow-info/20 hover:scale-105 transition-transform"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                        </svg>
                        Let's Talk on WhatsApp
                    </a>

                    {/* Email Button */}
                    <a
                        href="mailto:mdoyeskuruni72@gmail.com"
                        className="btn btn-outline border-base-300 text-base-content hover:bg-base-200 hover:border-info rounded-xl px-8 capitalize font-semibold bg-base-100 hover:scale-105 transition-transform"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="2" y="4" width="20" height="16" rx="2"></rect>
                            <path d="M2 4l10 8 10-8"></path>
                        </svg>
                        Send Email
                    </a>

                </div>
            </motion.div>
        </section>
    );
};

export default CTASection;