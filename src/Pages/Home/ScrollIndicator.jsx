import React from 'react';
import { motion } from 'framer-motion';

const ScrollIndicator = () => {
    return (
        <section className="w-full flex justify-center py-2 bg-base-100 transition-colors duration-300">

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="relative flex justify-center items-center"
            >
                {/* Mouse Body Outline */}
                <div className="w-8 h-12 border-2 border-base-content/30 rounded-full flex justify-center p-1.5">

                    {/* Animated Scroll Wheel */}
                    <motion.div
                        animate={{
                            y: [0, 16, 0],       // Moves down 16px, then back up
                            opacity: [1, 0, 0],  // Fades out as it goes down
                        }}
                        transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="w-1.5 h-3 bg-blue-500 rounded-full"
                    />

                </div>
            </motion.div>

        </section>
    );
};

export default ScrollIndicator;