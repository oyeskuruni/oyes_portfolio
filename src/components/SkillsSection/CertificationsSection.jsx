import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// --- MOCK CERTIFICATION DATA ---
const certifications = [
    {
        id: 1,
        title: "Google Ads Search Certification",
        issuer: "Google Skillshop",
        category: "Google",
        tags: ["Google Ads", "Search", "PPC"],
    },
    {
        id: 2,
        title: "Google Ads Display Certification",
        issuer: "Google Skillshop",
        category: "Google",
        tags: ["Google Ads", "Display", "Banner Ads"],
    },
    {
        id: 3,
        title: "Google Ads Video Certification",
        issuer: "Google Skillshop",
        category: "Google",
        tags: ["Google Ads", "Video", "YouTube Ads"],
    },
    {
        id: 4,
        title: "Google Ads AI-Powered Shopping Certification",
        issuer: "Google Skillshop",
        category: "Google",
        tags: ["Google Ads", "Shopping", "E-commerce"],
    },
    {
        id: 5,
        title: "Google Ads Apps Certification",
        issuer: "Google Skillshop",
        category: "Google",
        tags: ["Google Ads", "App Marketing", "Mobile"],
    },
    {
        id: 6,
        title: "Google Ads Measurement Certification",
        issuer: "Google Skillshop",
        category: "Google",
        tags: ["Google Ads", "Analytics", "Measurement"],
    },
    {
        id: 7,
        title: "Social Media Marketing Certification",
        issuer: "HubSpot Academy",
        category: "HubSpot",
        tags: ["Social Media", "Marketing", "Strategy"],
    },
    {
        id: 8,
        title: "Digital Marketing Certification",
        issuer: "HubSpot Academy",
        category: "HubSpot",
        tags: ["Digital Marketing", "Inbound", "SEO"],
    }
];

const categories = [
    { id: 'All', label: 'All Certificates', count: 14 },
    { id: 'Google', label: 'Google', count: 6 },
    { id: 'HubSpot', label: 'HubSpot', count: 2 },
    { id: 'Skilluper', label: 'Skilluper', count: 2 },
    { id: 'SR Dream IT', label: 'SR Dream IT', count: 1 },
    { id: 'Grameenphone', label: 'Grameenphone', count: 3 },
];

const CertificationsSection = () => {
    const [activeFilter, setActiveFilter] = useState('All');

    // Filter Logic
    const filteredCerts = activeFilter === 'All'
        ? certifications
        : certifications.filter(cert => cert.category === activeFilter);

    // Animation Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
    };

    const cardVariants = {
        hidden: { opacity: 0, scale: 0.9 },
        visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
        exit: { opacity: 0, scale: 0.9, transition: { duration: 0.2 } }
    };

    return (
        <section className="py-24 bg-base-100 text-base-content min-h-screen transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-6">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-col items-center text-center space-y-4 mb-10"
                >
                    {/* Top Badge */}
                    <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-500 text-xs font-bold tracking-wide">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 15v5s3-1 3-5"></path>
                            <path d="M12 15v5s-3-1-3-5"></path>
                            <circle cx="12" cy="8" r="5"></circle>
                        </svg>
                        14 Professional Certifications
                    </div>

                    {/* Heading */}
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                        Verified <span className="text-info">Certifications</span>
                    </h2>

                    {/* Subheading */}
                    <p className="text-base-content/60 text-sm md:text-base max-w-2xl">
                        Internationally recognized certifications from Google, HubSpot, and other leading platforms — proving expertise in digital marketing, advertising, and AI-driven strategies.
                    </p>
                </motion.div>

                {/* Filter Bar */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex flex-wrap justify-center gap-3 mb-12"
                >
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveFilter(cat.id)}
                            className={`px-5 py-2 rounded-full text-xs font-bold border transition-all duration-300 flex items-center gap-2 ${activeFilter === cat.id
                                ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20'
                                : 'bg-transparent text-base-content/70 border-base-300 hover:border-info hover:text-info'
                                }`}
                        >
                            {cat.label}
                            <span className={`text-[9px] px-1.5 py-0.5 rounded-full ${activeFilter === cat.id ? 'bg-blue-700 text-white' : 'bg-base-200 text-base-content/50'
                                }`}>
                                {cat.count}
                            </span>
                        </button>
                    ))}
                </motion.div>

                {/* Certifications Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    <AnimatePresence mode='popLayout'>
                        {filteredCerts.map((cert) => (
                            <motion.div
                                key={cert.id}
                                layout
                                variants={cardVariants}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                                className="bg-base-200 border border-base-300 rounded-2xl p-4 flex flex-col hover:-translate-y-1 hover:border-info/40 hover:shadow-xl hover:shadow-base-300/10 transition-all duration-300 group"
                            >

                                {/* Certificate Image Placeholder */}
                                <div className="w-full aspect-[4/3] bg-white rounded-xl mb-5 relative overflow-hidden flex flex-col items-center justify-center p-4 border border-base-300 shadow-inner group-hover:scale-[1.02] transition-transform duration-300">

                                    {/* Verified Badge */}
                                    <div className="absolute top-2 right-2 bg-blue-500 text-white text-[10px] font-bold px-2 py-1 rounded-md shadow-sm flex items-center gap-1 z-10">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="20 6 9 17 4 12"></polyline>
                                        </svg>
                                        Verified
                                    </div>

                                    {/* Faux Certificate Visuals */}
                                    <div className="w-12 h-12 rounded-full border-4 border-base-200 flex items-center justify-center mb-4">
                                        {/* Generic Google/Hubspot style icon mockup */}
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-base-300" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>
                                    </div>
                                    <div className="w-3/4 h-2 bg-base-200 rounded-full mb-2"></div>
                                    <div className="w-1/2 h-1.5 bg-base-200 rounded-full mb-6"></div>

                                    <div className="w-full space-y-1.5 mt-auto">
                                        <div className="w-full h-1 bg-base-200 rounded-full"></div>
                                        <div className="w-5/6 h-1 bg-base-200 rounded-full"></div>
                                    </div>

                                    {/* Fake QR Code */}
                                    <div className="absolute bottom-3 right-3 w-6 h-6 bg-base-200 rounded-sm"></div>
                                </div>

                                {/* Text Content */}
                                <h3 className="font-bold text-sm text-base-content mb-1 leading-snug line-clamp-2 min-h-[40px]">
                                    {cert.title}
                                </h3>
                                <p className="text-xs text-base-content/60 mb-4">
                                    {cert.issuer}
                                </p>

                                {/* Tags */}
                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {cert.tags.map((tag, idx) => (
                                        <span key={idx} className="bg-base-300/50 border border-base-300 px-2 py-1 rounded text-[10px] font-medium text-base-content/70">
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>

                {/* Empty State Fallback (just in case) */}
                {filteredCerts.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                        className="w-full py-12 text-center text-base-content/50 font-medium"
                    >
                        No certificates found for this category.
                    </motion.div>
                )}

            </div>
        </section>
    );
};

export default CertificationsSection;