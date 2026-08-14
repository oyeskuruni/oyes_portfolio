import React from 'react';
import { motion } from 'framer-motion';

// --- MOCK DATA ---
const servicesData = [
    {
        id: 1,
        title: 'Facebook & Instagram Ads',
        desc: 'Complete ads setup, management & optimization with detailed data analysis an...',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-blue-500" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.04c-5.5 0-10 4.48-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.45h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 008.44-9.9c0-5.54-4.5-10.02-10-10.02z" />
            </svg>
        ),
        tags: ['Ads Setup', 'Campaign Management', 'A/B Testing', 'ROI Optimization'],
    },
    {
        id: 2,
        title: 'Google Ads',
        desc: 'Search Ads, P-Max & Shopping Ads setup and management for maximum visibility a...',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-red-500" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.85 3.18-1.78 4.15-1.15 1.15-2.72 2.32-5.36 2.32-4.66 0-8.35-3.87-8.35-8.62s3.69-8.62 8.35-8.62c2.42 0 4.26.97 5.56 2.24l2.36-2.36C19.5 1.8 16.65.65 12.48.65 6.13.65.98 5.76.98 12s5.15 11.35 11.5 11.35c3.38 0 6.13-1.13 8.23-3.34 2.15-2.15 2.82-5.18 2.82-7.61 0-.66-.06-1.23-.15-1.68h-10.9z" />
            </svg>
        ),
        tags: ['Search Ads', 'P-Max Campaigns', 'Shopping Ads', 'Keyword Strategy'],
    },
    {
        id: 3,
        title: 'YouTube Ads',
        desc: 'Video promotion campaigns with strategic setup and management for brand...',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-red-600" viewBox="0 0 24 24" fill="currentColor">
                <path d="M23.5 6.18a3 3 0 00-2.12-2.13C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3 3 0 00.5 6.18C0 8.06 0 12 0 12s0 3.94.5 5.82a3 3 0 002.12 2.13c1.88.55 9.38.55 9.38.55s7.5 0 9.38-.55a3 3 0 002.12-2.13c.5-1.88.5-5.82.5-5.82s0-3.94-.5-5.82zM9.5 15.5v-7L15.6 12l-6.1 3.5z" />
            </svg>
        ),
        tags: ['Video Ads', 'TrueView Ads', 'Bumper Ads', 'Audience Targeting'],
    },
    {
        id: 4,
        title: 'TikTok Ads',
        desc: 'Reach Gen-Z and millennial audiences with engaging TikTok ad campaigns and viral...',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-base-content" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.01.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93v7.2a7.16 7.16 0 01-7.04 7.16 7.14 7.14 0 01-7.15-6.84 7.16 7.16 0 016.34-7.4v4.11a3.1 3.1 0 00-2.22 2.82 3.13 3.13 0 003.22 3.2 3.12 3.12 0 003.1-3.23V.02h-.33z" />
            </svg>
        ),
        tags: ['In-Feed Ads', 'Spark Ads', 'Branded Effects', 'Viral Strategy'],
    },
    {
        id: 5,
        title: 'Tracking Setup',
        desc: 'Complete tracking infrastructure with Facebook Pixel, CAPI, GTM, GA4, Stape...',
        icon: <span className="text-xl">📊</span>,
        tags: ['Facebook Pixel', 'GTM & GA4', 'Server-Side Tracking', 'Data Analytics'],
    },
    {
        id: 6,
        title: 'ManyChat Automation',
        desc: 'Automated conversations for Facebook, Instagram & TikTok to boost engagement...',
        icon: <span className="text-xl">💬</span>,
        tags: ['Chat Flows', 'Lead Generation', 'Auto Responses', 'Multi-Platform'],
    },
    {
        id: 7,
        title: 'Content Suggestion',
        desc: 'Brand-specific content ideas backed by deep research — discover what formats a...',
        icon: <span className="text-xl">💡</span>,
        tags: ['Niche Research', 'Format Ideas', 'Hook Strategy', 'Competitor Insights'],
    },
    {
        id: 8,
        title: 'Overall Business Audit',
        desc: 'Complete audit of your social accounts, content & website with actionable...',
        icon: <span className="text-xl">📋</span>,
        tags: ['Social Audit', 'Website Review', 'Competitor Research', 'Action Plan'],
    },
    {
        id: 9,
        title: 'AI Ad Creative Images',
        desc: 'AI-powered ad creative images tailored to your brand tone and theme. 20 high-qualit...',
        icon: <span className="text-xl">🎨</span>,
        tags: ['Brand-Tailored Design', 'ChatGPT & Canva AI', '20 HQ Images', 'High Engagement'],
    },
    {
        id: 10,
        title: 'AI Video Content',
        desc: 'Branded video content powered by Google Omni advanced AI. Includes brand analysi...',
        icon: <span className="text-xl">🎥</span>,
        tags: ['Google Omni AI', '30s-1min Videos', 'Script Engineering', '10 Video Pack'],
    },
    {
        id: 11,
        title: 'Google Business Profile',
        desc: 'Dominate local search results. I fully optimize your GBP and business listings to attract more local foot traffic and calls.',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
            </svg>
        ),
        tags: ['GBP Setup', 'Local SEO', 'Business Listings', 'Maps Ranking'],
    },
    {
        id: 12,
        title: 'Local SEO Audit & Citations',
        desc: 'Comprehensive auditing of your local search presence and building accurate NAP citations across top directories.',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-orange-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="9" y1="3" x2="9" y2="21"></line>
                <path d="M13 8l2 2 4-4"></path>
            </svg>
        ),
        tags: ['Deep Audit', 'Citation Building', 'Directory Listing', 'NAP Consistency'],
    },
    {
        id: 13,
        title: 'Facebook Page Setup & SEO',
        desc: 'Complete Facebook page creation, professional optimization, and SEO setup...',
        icon: <span className="text-xl">🌐</span>,
        tags: ['Page Creation', 'Professional SEO', 'Info Setup', 'Cover Design', 'Optimization'],
    },
    {
        id: 14,
        title: 'ChatGPT Ads',
        desc: 'Run ads inside ChatGPT — the next frontier in AI-driven advertising. Reach high-intent...',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-base-content" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.28 9.82a8.88 8.88 0 00-.78-4.27 8.8 8.8 0 00-3.6-3.6 8.87 8.87 0 00-8.52.26A8.8 8.8 0 005.1 1.76a8.87 8.87 0 00-4.27.78 8.8 8.8 0 00-3.6 3.6 8.88 8.88 0 00-.78 4.27 8.8 8.8 0 001.3 4.8 8.88 8.88 0 00.78 4.27 8.8 8.8 0 003.6 3.6 8.87 8.87 0 008.52-.26 8.8 8.8 0 004.28.45 8.87 8.87 0 004.27-.78 8.8 8.8 0 003.6-3.6 8.88 8.88 0 00.78-4.27 8.8 8.8 0 00-1.3-4.8zm-9.87 11.23a6.83 6.83 0 01-5.18-2.4 1 1 0 00-.36-.26l-3.23-1.87a6.8 6.8 0 01-2.4-5.18 6.83 6.83 0 011.66-4.9l.48.28 4 2.32a2 2 0 011 1.74v4.64l3.1-1.8v-3.6a.63.63 0 00-.32-.55l-3.2-1.85V4.62a6.82 6.82 0 017.58-.93 1 1 0 00.43.14l3.23 1.86a6.8 6.8 0 012.4 5.18 6.83 6.83 0 01-1.66 4.9l-.48-.28-4-2.32a2 2 0 01-1-1.74V6.8l-3.1 1.8v3.6a.63.63 0 00.32.55l3.2 1.85v3.23a6.82 6.82 0 01-2.9 3.22z" />
            </svg>
        ),
        tags: ['AI-Native Targeting', 'Conversational Ads', 'USA Market', 'Launch Phase'],
        isComingSoon: true,
    }
];

const HomeServicesSection = () => {
    // Animation Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
    };

    return (
        <section className="py-24 bg-base-100 text-base-content transition-colors duration-300 w-full relative">

            {/* Header Container */}
            <div className="max-w-7xl mx-auto px-6 mb-16 flex flex-col items-center text-center space-y-4">

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
                    className="px-4 py-1.5 rounded-full bg-success/10 text-success text-sm font-semibold inline-block border border-success/20"
                >
                    What I Offer
                </motion.div>

                <motion.h2
                    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, delay: 0.1 }}
                    className="text-4xl md:text-5xl font-bold tracking-tight"
                >
                    Services That <span className="text-info">Drive Results</span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, delay: 0.2 }}
                    className="text-base-content/60 max-w-2xl text-lg leading-relaxed"
                >
                    From ads setup to automation, I provide end-to-end digital marketing solutions that help your business grow exponentially.
                </motion.p>
            </div>

            {/* Grid Container */}
            <motion.div
                variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }}
                className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
                {servicesData.map((service) => {

                    // Special Render for "Coming Soon" card
                    if (service.isComingSoon) {
                        return (
                            <motion.div key={service.id} variants={itemVariants} className="relative group h-full">
                                {/* Glowing Outer Border wrapper */}
                                <div className="h-full rounded-2xl bg-gradient-to-b from-info via-info/50 to-base-200 p-[1px] shadow-[0_0_30px_rgba(var(--in),0.2)] group-hover:shadow-[0_0_40px_rgba(var(--in),0.4)] transition-all duration-300">
                                    <div className="h-full bg-base-200 rounded-[15px] flex flex-col overflow-hidden relative">

                                        {/* Coming Soon Banner */}
                                        <div className="bg-gradient-to-r from-info to-primary text-info-content text-[11px] font-bold text-center py-1.5 uppercase tracking-widest flex items-center justify-center gap-2">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                                            </svg>
                                            Coming Soon
                                            <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
                                            </svg>
                                        </div>

                                        <div className="p-6 flex-1 flex flex-col">
                                            <div className="flex items-center gap-4 mb-4">
                                                <div className="w-12 h-12 rounded-xl bg-base-100 border border-base-300 flex items-center justify-center shadow-sm">
                                                    {service.icon}
                                                </div>
                                            </div>

                                            <h3 className="text-xl font-bold mb-2">{service.title}</h3>

                                            {/* Special Inner Badge */}
                                            <div className="inline-flex items-center gap-1.5 mb-3 px-2.5 py-1 rounded-md bg-success/10 border border-success/20 text-success text-[10px] uppercase font-bold w-max">
                                                <span className="w-1.5 h-1.5 rounded-full bg-success"></span>
                                                Available: USA Market
                                            </div>

                                            <p className="text-base-content/60 text-sm leading-relaxed mb-6 flex-1">
                                                {service.desc}
                                            </p>

                                            <div className="flex flex-wrap gap-2 mt-auto">
                                                {service.tags.map((tag, i) => (
                                                    <span key={i} className="px-3 py-1.5 rounded-lg border border-info/30 bg-info/5 text-info text-xs font-medium">
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    }

                    // Standard Card Render
                    return (
                        <motion.div
                            key={service.id} variants={itemVariants}
                            className="bg-base-200 border border-base-300 rounded-2xl p-6 flex flex-col hover:-translate-y-1 hover:shadow-xl hover:shadow-base-300/20 transition-all duration-300 group"
                        >
                            <div className="flex items-center gap-4 mb-5">
                                <div className="w-12 h-12 rounded-xl bg-base-100 border border-base-300 flex items-center justify-center shadow-sm group-hover:border-primary/30 transition-colors">
                                    {service.icon}
                                </div>
                            </div>

                            <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                            <p className="text-base-content/60 text-sm leading-relaxed mb-6 flex-1">
                                {service.desc}
                            </p>

                            <div className="flex flex-wrap gap-2 mt-auto">
                                {service.tags.map((tag, i) => (
                                    <span key={i} className="px-3 py-1.5 rounded-lg border border-base-300 bg-base-100/50 text-base-content/70 text-xs font-medium">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    );
                })}
            </motion.div>

            {/* Bottom Button */}
            <motion.div
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                className="mt-16 flex justify-center"
            >
                <button className="btn border-none bg-gradient-to-r from-info to-success text-white rounded-xl px-8 capitalize font-semibold shadow-lg shadow-info/20 hover:scale-105 transition-transform">
                    View All Services
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                </button>
            </motion.div>

        </section>
    );
};

export default HomeServicesSection;