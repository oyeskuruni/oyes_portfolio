import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router';

const ScaleCTASection = () => {
    return (
        <section className="py-24 bg-base-100 text-base-content flex justify-center px-6 transition-colors duration-300">

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="relative w-full max-w-5xl bg-base-200/50 backdrop-blur-sm border border-base-300 rounded-3xl p-10 md:p-16 text-center overflow-hidden shadow-2xl shadow-base-300/5"
            >

                {/* Subtle Background Glows inside the card */}
                <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-success/10 rounded-full blur-[100px] pointer-events-none z-0"></div>
                <div className="absolute -top-20 -right-20 w-72 h-72 bg-info/10 rounded-full blur-[100px] pointer-events-none z-0"></div>

                {/* Content Container */}
                <div className="relative z-10 flex flex-col items-center">

                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
                        Ready to <span className="text-info">Scale Your Business?</span>
                    </h2>

                    <p className="text-base-content/60 text-sm md:text-base max-w-2xl mb-10">
                        Let's discuss your goals and create a custom strategy that drives real results.
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-4">

                        {/* WhatsApp Button */}
                        <a
                            href="https://wa.me/8801749392608?text=I'm%20interested%20in%20your%20services.%20Can%20you%20provide%20a%20quote?"
                            target="_blank"
                            rel="noreferrer"
                            className="btn border-none bg-gradient-to-r from-blue-500 to-emerald-400 text-white rounded-xl px-8 capitalize font-semibold shadow-lg shadow-blue-500/20 hover:scale-105 transition-transform"
                        >
                            Let's Talk on WhatsApp
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </a>

                        {/* Contact Form Button */}
                        <Link
                            to="/contact"

                            className="btn btn-outline border-base-300 text-base-content hover:bg-base-200 hover:border-info rounded-xl px-8 capitalize font-semibold bg-base-100/50 hover:scale-105 transition-transform"
                        >
                            Contact Form
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </Link>

                    </div>
                </div>

            </motion.div>

        </section>
    );
};

export default ScaleCTASection;