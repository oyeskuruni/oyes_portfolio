import React from 'react';
import { motion } from 'framer-motion';

const FloatingChatButton = () => {
    return (
        // মেইন কন্টেইনার যা স্ক্রিনের নিচে ফিক্সড থাকবে
        <div className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-[100] flex items-center justify-center w-14 h-14 md:w-16 md:h-16">

            {/* পেছনের ব্রীদিং/পালসিং অ্যানিমেশন (স্মুথলি বড় ও ছোট হবে) */}
            <motion.div
                animate={{
                    scale: [0.8, 1, 0.8],
                    opacity: [0.8, 1, 0.8]
                }}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="absolute inset-0 rounded-full bg-gradient-to-br from-[#f060f5] to-[#e43a3a] blur-md"
            />

            {/* আসল বাটন */}
            <motion.button
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 0.9, opacity: 1 }}
                transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
                whileHover={{ scale: 1 }}
                whileTap={{ scale: 0.9 }}
                // onClick={() => {
                //     console.log("Chat button clicked!");
                // }}
                className="relative z-10 w-full h-full rounded-full bg-gradient-to-br from-[#f060f5] to-[#e43a3a] flex items-center justify-center shadow-[0_0_15px_rgba(96,138,245,0.5)] text-white border border-white/20"
            >
                {/* রোবট আইকন */}
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    <path d="M12 2v2" />
                    <path d="M3 12h3" />
                    <path d="M18 12h3" />
                    <rect x="6" y="6" width="12" height="12" rx="3" />
                    <line x1="10" y1="12" x2="10.01" y2="12" />
                    <line x1="14" y1="12" x2="14.01" y2="12" />
                </svg>
            </motion.button>

        </div>
    );
};

export default FloatingChatButton;