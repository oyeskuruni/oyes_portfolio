import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ScrollToTop = () => {
    const [isVisible, setIsVisible] = useState(false);

    // ইউজার 300px নিচে স্ক্রল করলে বাটনটি শো করবে
    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener("scroll", toggleVisibility);

        // ক্লিনআপ ফাংশন
        return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    // স্মুথভাবে একদম উপরে যাওয়ার ফাংশন
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.button
                    initial={{ opacity: 0, scale: 0.5, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.5, y: 20 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    // whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={scrollToTop}
                    // FloatingChatButton-এর মতো হুবহু গ্রেডিয়েন্ট এবং স্টাইল বসানো হয়েছে
                    className="fixed bottom-26 right-4 md:bottom-28 md:right-6 z-[90] flex items-center justify-center w-13 h-13 rounded-full bg-gradient-to-r from-info to-success text-white"
                >
                    {/* আপ অ্যারো (Up Arrow) আইকন */}
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-5 h-5 md:w-6 md:h-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
                    </svg>
                </motion.button>
            )}
        </AnimatePresence>
    );
};

export default ScrollToTop;