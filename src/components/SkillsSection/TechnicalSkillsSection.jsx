import React from 'react';
import { motion } from 'framer-motion';

// --- SKILLS DATA ---
const skillCategories = [
    {
        id: 1,
        title: "Advertising Platforms",
        skills: [
            { name: "Facebook Ads", level: 95 },
            { name: "Instagram Ads", level: 95 },
            { name: "Google Ads", level: 90 },
            { name: "YouTube Ads", level: 88 },
            { name: "TikTok Ads", level: 85 },
        ]
    },
    {
        id: 2,
        title: "Tracking & Analytics",
        skills: [
            { name: "Facebook Pixel & CAPI", level: 95 },
            { name: "Google Tag Manager", level: 92 },
            { name: "Google Analytics 4", level: 90 },
            { name: "Stape Server", level: 88 },
            { name: "Microsoft Clarity", level: 85 },
        ]
    },
    {
        id: 3,
        title: "Automation & Tools",
        skills: [
            { name: "ManyChat", level: 92 },
            { name: "Data Analysis", level: 88 },
            { name: "A/B Testing", level: 90 },
            { name: "Neuro Marketing", level: 85 },
            { name: "AI Tools", level: 88 },
        ]
    }
];

const TechnicalSkillsSection = () => {
    // Animation Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15, delayChildren: 0.1 }
        },
    };

    const cardVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
    };

    return (
        <section className="py-24 bg-base-100 text-base-content transition-colors duration-300 w-full">
            <div className="max-w-7xl mx-auto px-6">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-14"
                >
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                        Technical <span className="text-info">Skills</span>
                    </h2>
                </motion.div>

                {/* Skills Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {skillCategories.map((category) => (
                        <motion.div
                            key={category.id}
                            variants={cardVariants}
                            className="bg-base-200 border border-base-300 rounded-3xl p-8 shadow-xl shadow-base-300/10 hover:border-info/30 transition-colors duration-300 flex flex-col"
                        >
                            <h3 className="text-lg font-bold text-base-content mb-8">
                                {category.title}
                            </h3>

                            <div className="space-y-6 flex-1">
                                {category.skills.map((skill, idx) => (
                                    <div key={idx} className="w-full">
                                        {/* Label & Percentage */}
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="text-sm font-semibold text-base-content/90">
                                                {skill.name}
                                            </span>
                                            <span className="text-sm font-bold text-blue-500">
                                                {skill.level}%
                                            </span>
                                        </div>

                                        {/* Progress Bar Track */}
                                        <div className="w-full h-2 bg-base-300 rounded-full overflow-hidden">
                                            {/* Progress Bar Fill with Animation */}
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${skill.level}%` }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 + (idx * 0.1) }}
                                                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-fuchsia-500"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

            </div>
        </section>
    );
};

export default TechnicalSkillsSection;