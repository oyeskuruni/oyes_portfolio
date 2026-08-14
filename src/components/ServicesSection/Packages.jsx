import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// --- DYNAMIC DUMMY DATA FOR ALL 3 TIERS ---
const packages = [
    {
        id: 1,
        title: "Facebook & Instagram Ads",
        period: "/month",
        borderColor: "border-t-blue-500",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-blue-500" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.04c-5.5 0-10 4.48-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.45h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 008.44-9.9c0-5.54-4.5-10.02-10-10.02z" /></svg>
        ),
        hasBonus: true,
        // Dynamic Content based on Tier
        price: { Basic: "$199", Standard: "$399", Premium: "$699" },
        description: {
            Basic: "Essential ads management for local businesses testing the waters with lower ad spends.",
            Standard: "Full ads management with optimization, A/B testing, performance analysis for growing brands.",
            Premium: "Aggressive scaling strategy with daily monitoring, custom creatives, and dedicated support."
        },
        features: {
            Basic: ["Campaign Setup & Strategy", "Basic Audience Targeting", "1 Ad Creative Testing", "Monthly Reporting"],
            Standard: ["Campaign Setup & Strategy", "Audience Research & Targeting", "Ad Creative Optimization", "A/B Split Testing", "ROI Optimization", "Monthly Reporting"],
            Premium: ["Everything in Standard", "Daily Account Monitoring", "Advanced Retargeting Funnels", "Custom Lookalike Audiences", "Weekly Video Consultations"]
        }
    },
    {
        id: 2,
        title: "Google Ads",
        period: "/month",
        borderColor: "border-t-yellow-500",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-yellow-500" viewBox="0 0 24 24" fill="currentColor"><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.85 3.18-1.78 4.15-1.15 1.15-2.72 2.32-5.36 2.32-4.66 0-8.35-3.87-8.35-8.62s3.69-8.62 8.35-8.62c2.42 0 4.26.97 5.56 2.24l2.36-2.36C19.5 1.8 16.65.65 12.48.65 6.13.65.98 5.76.98 12s5.15 11.35 11.5 11.35c3.38 0 6.13-1.13 8.23-3.34 2.15-2.15 2.82-5.18 2.82-7.61 0-.66-.06-1.23-.15-1.68h-10.9z" /></svg>
        ),
        hasBonus: true,
        price: { Basic: "$249", Standard: "$399", Premium: "$799" },
        description: {
            Basic: "Standard Search Ads setup for businesses looking to capture high-intent local traffic.",
            Standard: "Search, P-Max & Shopping Ads management with bid optimization and conversion tracking.",
            Premium: "Comprehensive ecosystem management including Display network and YouTube retargeting."
        },
        features: {
            Basic: ["Search Ads Campaign", "Basic Keyword Research", "Quality Score Improvement", "Monthly Reports"],
            Standard: ["Search Ads Campaign", "Performance Max (P-Max)", "Shopping Ads Setup", "Keyword Research & Strategy", "Bid Optimization", "Conversion Tracking", "Monthly Reports"],
            Premium: ["Everything in Standard", "Display Ads Management", "Competitor Click Analysis", "Negative Keyword Scaling", "Priority Email Support"]
        }
    },
    {
        id: 3,
        title: "YouTube Ads",
        period: "/month",
        borderColor: "border-t-red-500",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-red-500" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.18a3 3 0 00-2.12-2.13C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3 3 0 00.5 6.18C0 8.06 0 12 0 12s0 3.94.5 5.82a3 3 0 002.12 2.13c1.88.55 9.38.55 9.38.55s7.5 0 9.38-.55a3 3 0 002.12-2.13c.5-1.88.5-5.82.5-5.82s0-3.94-.5-5.82zM9.5 15.5v-7L15.6 12l-6.1 3.5z" /></svg>
        ),
        hasBonus: true,
        price: { Basic: "$199", Standard: "$299", Premium: "$499" },
        description: {
            Basic: "Brand awareness campaigns using basic TrueView in-stream ads to build your audience.",
            Standard: "Video ad campaign management with audience targeting, optimization, and tracking.",
            Premium: "Direct-response YouTube scaling with multi-video sequence funnels for maximum ROI."
        },
        features: {
            Basic: ["TrueView In-Stream Ads", "Basic Audience Targeting", "Monthly Reporting"],
            Standard: ["TrueView In-Stream Ads", "Discovery Ads", "Bumper Ads", "Video Action Campaigns", "Audience Targeting", "Video ROI Optimization", "Remarketing Setup"],
            Premium: ["Everything in Standard", "Video Sequencing", "Custom Intent Audiences", "A/B Video Hook Testing"]
        }
    },
    {
        id: 4,
        title: "YouTube Video SEO",
        period: "/video",
        borderColor: "border-t-red-500",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-red-500" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.18a3 3 0 00-2.12-2.13C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3 3 0 00.5 6.18C0 8.06 0 12 0 12s0 3.94.5 5.82a3 3 0 002.12 2.13c1.88.55 9.38.55 9.38.55s7.5 0 9.38-.55a3 3 0 002.12-2.13c.5-1.88.5-5.82.5-5.82s0-3.94-.5-5.82zM9.5 15.5v-7L15.6 12l-6.1 3.5z" /></svg>
        ),
        hasBonus: false,
        price: { Basic: "$49", Standard: "$149", Premium: "$349" },
        description: {
            Basic: "Basic SEO optimization for 1 video to help it rank better in YouTube search results.",
            Standard: "Comprehensive YouTube SEO with keyword research, competitor analysis, and channel strategy.",
            Premium: "Full channel overhaul, batch optimization (up to 5 videos), and long-term content strategy."
        },
        features: {
            Basic: ["Title & Description Optimization", "Basic Tags", "Thumbnail Advice"],
            Standard: ["Keyword Research & Optimization", "Title & Description Optimization", "Tag Strategy & Implementation", "Thumbnail Optimization Tips", "Competitor Analysis", "End Screen & Cards Setup"],
            Premium: ["Everything in Standard", "Channel Optimization", "Topic Cluster Research", "Retention Analytics Review"]
        }
    },
    {
        id: 5,
        title: "TikTok Ads",
        period: "/month",
        borderColor: "border-t-purple-500",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-purple-500" viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.01.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93v7.2a7.16 7.16 0 01-7.04 7.16 7.14 7.14 0 01-7.15-6.84 7.16 7.16 0 016.34-7.4v4.11a3.1 3.1 0 00-2.22 2.82 3.13 3.13 0 003.22 3.2 3.12 3.12 0 003.1-3.23V.02h-.33z" /></svg>
        ),
        hasBonus: true,
        price: { Basic: "$199", Standard: "$299", Premium: "$599" },
        description: {
            Basic: "Simple In-Feed ads to drive traffic to your store using your existing organic content.",
            Standard: "Full TikTok ads management — In-Feed, Spark Ads, creative strategy, and optimization.",
            Premium: "Viral growth strategy with influencer whitelisting, custom scripts, and aggressive scaling."
        },
        features: {
            Basic: ["In-Feed Ads", "Basic Targeting", "Monthly Report"],
            Standard: ["In-Feed Ads", "Spark Ads", "TopView Ads", "Branded Hashtag Challenges", "Creative Strategy", "Audience Insights", "Campaign Optimization"],
            Premium: ["Everything in Standard", "Influencer Collaboration", "UGC Script Writing", "Trend Jacking Strategy"]
        }
    },
    {
        id: 6,
        title: "Tracking Setup",
        period: "/setup",
        borderColor: "border-t-orange-500",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-orange-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"></path><path d="M22 12A10 10 0 0 0 12 2v10z"></path></svg>
        ),
        hasBonus: false,
        specialBox: true,
        price: { Basic: "$99", Standard: "$199", Premium: "$399" },
        description: {
            Basic: "Standard client-side pixel setup for simple websites and lead generation forms.",
            Standard: "Complete tracking infrastructure with advanced setup, custom dashboards, and support.",
            Premium: "Enterprise-grade server-side tracking to completely bypass iOS 14+ data loss issues."
        },
        features: {
            Basic: ["Facebook Pixel Setup", "Google Analytics 4 (Basic)", "Standard Events"],
            Standard: ["Facebook Pixel Setup", "Conversions API (CAPI)", "Google Tag Manager", "Google Analytics 4", "Stape Server-Side Tracking", "Custom Event Tracking"],
            Premium: ["Everything in Standard", "Microsoft Clarity", "Custom Dashboards", "Offline Conversion Tracking", "Data Discrepancy Audits"]
        }
    }
];

const PricingSection = () => {
    // State for toggling between Basic, Standard, Premium
    const [activeTab, setActiveTab] = useState('Standard');

    // Animation Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
    };

    return (
        <section className="py-24 bg-base-100 text-base-content transition-colors duration-300 w-full relative">
            <div className="max-w-7xl mx-auto px-6">

                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12 flex flex-col items-center space-y-4"
                >
                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                        Choose Your <span className="text-info">Package</span>
                    </h2>
                    <p className="text-base-content/60 text-sm md:text-base max-w-xl">
                        Select the plan that fits your business needs — from one-time setup to full management
                    </p>

                    {/* FUNCTIONAL PLAN TABS */}
                    <div className="bg-base-200 p-1.5 rounded-full inline-flex border border-base-300 mt-4 shadow-sm relative">
                        {['Basic', 'Standard', 'Premium'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-8 py-2 rounded-full text-sm font-bold transition-all duration-300 relative z-10 ${activeTab === tab ? 'text-white' : 'text-base-content/60 hover:text-base-content'
                                    }`}
                            >
                                {tab}
                                {/* Active Tab Background Pill */}
                                {activeTab === tab && (
                                    <motion.div
                                        layoutId="active-pill"
                                        className="absolute inset-0 bg-blue-500 rounded-full shadow-md -z-10"
                                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                    />
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Management Duration Badge */}
                    <div className="mt-6 flex flex-col items-center gap-2">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-info/40 bg-info/10 text-info text-xs font-bold">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                            1 Month Management
                        </div>
                        <p className="text-xs text-base-content/50">1 month full management — we handle everything for you</p>
                    </div>
                </motion.div>

                {/* Pricing Grid */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {packages.map((pkg) => (
                        <motion.div
                            key={pkg.id}
                            variants={itemVariants}
                            className={`bg-base-200 rounded-2xl p-6 md:p-8 flex flex-col border border-base-300 border-t-4 ${pkg.borderColor} shadow-xl shadow-base-300/10 hover:-translate-y-1 transition-transform duration-300 relative`}
                        >

                            {/* Share Icon */}
                            <button className="absolute top-4 right-4 text-base-content/30 hover:text-info transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>
                            </button>

                            {/* Card Header */}
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 rounded-xl bg-base-100 flex items-center justify-center shadow-sm">
                                    {pkg.icon}
                                </div>
                                <h3 className="font-bold text-base-content text-lg leading-tight w-[70%]">{pkg.title}</h3>
                            </div>

                            {/* DYNAMIC Price based on Active Tab */}
                            <div className="mb-4 flex items-end gap-1">
                                {/* Animate presence allows smooth price transitions */}
                                <AnimatePresence mode='wait'>
                                    <motion.span
                                        key={activeTab}
                                        initial={{ opacity: 0, y: -5 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 5 }}
                                        className="text-4xl font-bold text-blue-500"
                                    >
                                        {pkg.price[activeTab]}
                                    </motion.span>
                                </AnimatePresence>
                                <span className="text-sm font-medium text-base-content/50 mb-1.5">{pkg.period}</span>
                            </div>

                            {/* DYNAMIC Description based on Active Tab */}
                            <p className="text-base-content/70 text-sm leading-relaxed mb-6 h-16">
                                {pkg.description[activeTab]}
                            </p>

                            {/* Conditional Render: Exclusive Bonus */}
                            {pkg.hasBonus && (
                                <div className="border border-success/30 bg-success/5 rounded-xl p-4 mb-6 relative mt-2 shrink-0">
                                    <div className="text-[10px] text-success font-bold uppercase tracking-wider absolute -top-2.5 left-4 bg-base-200 px-2 rounded-full border border-success/30">
                                        Exclusive Bonus
                                    </div>
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-xs font-bold text-base-content">2 Free Services Included</span>
                                        <span className="text-[10px] text-success font-bold">FREE</span>
                                    </div>
                                    <ul className="space-y-1.5">
                                        <li className="flex items-center gap-2 text-xs text-base-content/80">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 text-success" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                                            Content Suggestion
                                        </li>
                                        <li className="flex items-center gap-2 text-xs text-base-content/80">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 text-success" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                                            Overall Business Audit
                                        </li>
                                    </ul>
                                </div>
                            )}

                            {/* Conditional Render: Tracking Special Box */}
                            {pkg.specialBox && (
                                <div className="border border-warning/30 bg-warning/5 rounded-xl p-4 mb-6 relative mt-2 shrink-0">
                                    <div className="flex items-start gap-2 mb-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-warning mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                                        <div>
                                            <span className="text-xs font-bold text-base-content block">Why is Tracking Essential?</span>
                                            <span className="text-[10px] text-base-content/70">Without tracking, your ads are blind.</span>
                                        </div>
                                    </div>
                                    <button className="text-[10px] font-bold text-warning flex items-center gap-1 hover:underline">
                                        Learn More <svg xmlns="http://www.w3.org/2000/svg" className="w-3 h-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                                    </button>
                                </div>
                            )}

                            {/* DYNAMIC Features List based on Active Tab */}
                            <ul className="space-y-3 mb-8 flex-1">
                                {pkg.features[activeTab].map((feature, idx) => (
                                    <li key={idx} className="flex items-start gap-2.5 text-sm text-base-content/70">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            {/* CTA Button */}
                            <button className="btn btn-block border-none bg-gradient-to-r from-blue-500 to-teal-400 text-white rounded-xl capitalize font-semibold shadow-lg shadow-blue-500/20 hover:opacity-90 transition-opacity mt-auto">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                                Get Proposal
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 ml-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                            </button>

                        </motion.div>
                    ))}
                </motion.div>

            </div>
        </section>
    );
};

export default PricingSection;