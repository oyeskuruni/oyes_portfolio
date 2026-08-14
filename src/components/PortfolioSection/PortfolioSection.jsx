import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// --- MOCK PORTFOLIO DATA (Modeled from your screenshots) ---
const portfolioData = {
    meta: [
        {
            id: "m1",
            title: "Facebook Ads Dashboard - Full Funnel",
            badge: "$0.88 CPC",
            stats: [{ v: "3.5M", l: "Impressions" }, { v: "13.6K", l: "Link Clicks" }, { v: "$0.88", l: "CPC" }]
        },
        {
            id: "m2",
            title: "E-commerce Sales - $5K+ in a Day",
            badge: "$5,040 Sales",
            stats: [{ v: "$5,040", l: "Total Sales" }, { v: "65", l: "Orders" }, { v: "3.28%", l: "Conv. Rate" }]
        },
        {
            id: "m3",
            title: "Viral Page Growth - 251K Followers",
            badge: "+371% Growth",
            stats: [{ v: "251.6K", l: "Net Followers" }, { v: "679.6K", l: "Complete Views" }, { v: "+371%", l: "Growth" }]
        },
        {
            id: "m4",
            title: "Multi-Campaign Strategy - $56K Managed",
            badge: "$56K Managed",
            stats: [{ v: "$56,766", l: "Total Spent" }, { v: "229", l: "Purchases" }, { v: "2.4M", l: "Impressions" }]
        },
        {
            id: "m5",
            title: "Global Scale - 340 Active Campaigns",
            badge: "340 Campaigns",
            stats: [{ v: "340", l: "Campaigns" }, { v: "888K", l: "Reach" }, { v: "824K", l: "Impressions" }]
        },
        {
            id: "m6",
            title: "Lead Generation - $1.32 Per Registration",
            badge: "$1.32 / Lead",
            stats: [{ v: "87", l: "Registrations" }, { v: "$1.32", l: "Cost/Reg" }, { v: "+258%", l: "Growth" }]
        }
    ],
    google: [
        {
            id: "g1",
            title: "Google Ads - $939K Conversion Value",
            badge: "22.88x ROAS",
            stats: [{ v: "$939K", l: "Conv. Value" }, { v: "22.88x", l: "ROAS" }, { v: "$40.8K", l: "Ad Spend" }]
        },
        {
            id: "g2",
            title: "Search Campaign - 4.61K Conversions",
            badge: "$2.70 / Conv",
            stats: [{ v: "39.8K", l: "Clicks" }, { v: "4.61K", l: "Conversions" }, { v: "$2.70", l: "Cost/Conv" }]
        },
        {
            id: "g3",
            title: "Campaign Overview - 85.8K Conversions",
            badge: "$2.47 CPC",
            stats: [{ v: "42K", l: "Clicks" }, { v: "85.8K", l: "Conversions" }, { v: "$2.47", l: "Avg CPC" }]
        },
        {
            id: "g4",
            title: "High CTR Campaign - 21.48%",
            badge: "21.48% CTR",
            stats: [{ v: "21.48%", l: "CTR" }, { v: "92", l: "Conversions" }, { v: "$1.10", l: "avg CPC" }]
        },
        {
            id: "g5",
            title: "Multi-Campaign Dashboard - 146 Conversions",
            badge: "146 Conv",
            stats: [{ v: "31.8K", l: "Impressions" }, { v: "1.64K", l: "Clicks" }, { v: "146", l: "Conversions" }]
        },
        {
            id: "g6",
            title: "Search Terms Optimization - 65 Campaigns",
            badge: "65 Campaigns",
            stats: [{ v: "65", l: "Campaigns" }, { v: "8.90%", l: "CTR" }, { v: "Search", l: "Strategy" }]
        }
    ],
    tiktok: [
        {
            id: "t1",
            title: "TikTok Campaign - 1.62M Reach",
            badge: "1.6M Reach",
            stats: [{ v: "1.62M", l: "Reach" }, { v: "23,420", l: "Clicks" }, { v: "$683", l: "Cost" }]
        },
        {
            id: "t2",
            title: "TikTok Ads - 104 Conversions",
            badge: "6.91% CTR",
            stats: [{ v: "104", l: "Conversions" }, { v: "6.91%", l: "CTR" }, { v: "$0.22", l: "CPC" }]
        },
        {
            id: "t3",
            title: "TikTok + HubSpot - 94 Contacts",
            badge: "94 Contacts",
            stats: [{ v: "36.7K", l: "Impressions" }, { v: "94", l: "Contacts" }, { v: "15", l: "Deals" }]
        },
        {
            id: "t4",
            title: "Multi-Campaign Dashboard - 68K Sessions",
            badge: "68K Sessions",
            stats: [{ v: "68K+", l: "Sessions" }, { v: "8,430", l: "Clicks" }, { v: "32%", l: "Bounce" }]
        },
        {
            id: "t5",
            title: "All-in-One Marketing - $10.7K Managed",
            badge: "$10.7K Ads",
            stats: [{ v: "$10.8K", l: "Total Spend" }, { v: "2.3M", l: "Impressions" }, { v: "34.4K", l: "Clicks" }]
        },
        {
            id: "t6",
            title: "Spark Ads - 478 Conversions at $2.31",
            badge: "3.88% CTR",
            stats: [{ v: "478", l: "Conversions" }, { v: "$2.31", l: "CPA" }, { v: "845K", l: "Video Views" }]
        }
    ]
};

const tabConfigs = [
    {
        id: 'meta',
        label: 'Meta Ads',
        count: 11,
        activeColor: 'bg-blue-600 text-white border-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.4)]',
        badgeColor: 'bg-blue-700',
        icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.04c-5.5 0-10 4.48-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.45h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 008.44-9.9c0-5.54-4.5-10.02-10-10.02z" /></svg>
    },
    {
        id: 'google',
        label: 'Google Ads',
        count: 10,
        activeColor: 'bg-amber-500 text-white border-amber-500 shadow-[0_0_15px_rgba(245,158,11,0.4)]',
        badgeColor: 'bg-amber-600',
        icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.85 3.18-1.78 4.15-1.15 1.15-2.72 2.32-5.36 2.32-4.66 0-8.35-3.87-8.35-8.62s3.69-8.62 8.35-8.62c2.42 0 4.26.97 5.56 2.24l2.36-2.36C19.5 1.8 16.65.65 12.48.65 6.13.65.98 5.76.98 12s5.15 11.35 11.5 11.35c3.38 0 6.13-1.13 8.23-3.34 2.15-2.15 2.82-5.18 2.82-7.61 0-.66-.06-1.23-.15-1.68h-10.9z" /></svg>
    },
    {
        id: 'tiktok',
        label: 'TikTok Ads',
        count: 7,
        activeColor: 'bg-fuchsia-600 text-white border-fuchsia-600 shadow-[0_0_15px_rgba(192,38,211,0.4)]',
        badgeColor: 'bg-fuchsia-700',
        icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.01.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93v7.2a7.16 7.16 0 01-7.04 7.16 7.14 7.14 0 01-7.15-6.84 7.16 7.16 0 016.34-7.4v4.11a3.1 3.1 0 00-2.22 2.82 3.13 3.13 0 003.22 3.2 3.12 3.12 0 003.1-3.23V.02h-.33z" /></svg>
    }
];

const PortfolioSection = () => {
    const [activeTab, setActiveTab] = useState('meta');

    // Framer Motion Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
        exit: { opacity: 0, transition: { duration: 0.2 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 15, scale: 0.95 },
        visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: "easeOut" } },
    };

    return (
        <section className="py-24 bg-base-100 text-base-content transition-colors duration-300 min-h-screen">
            <div className="max-w-7xl mx-auto px-6">

                {/* Header Section */}
                <div className="text-center mb-10 flex flex-col items-center space-y-4">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-info/30 bg-info/10 text-info text-xs font-bold uppercase tracking-wider">
                        <span className="text-[14px]">📊</span> Real Ads Results
                    </div>

                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
                        Verified Ads <span className="text-info">Performance</span>
                    </h2>

                    <p className="text-base-content/60 text-sm md:text-base max-w-xl">
                        Real screenshots from ads dashboards — no fake numbers, just verified results from real campaigns.
                    </p>
                </div>

                {/* Custom Tab Navigation */}
                <div className="flex flex-wrap justify-center gap-4 mb-12 border-b border-base-300 pb-8">
                    {tabConfigs.map((tab) => {
                        const isActive = activeTab === tab.id;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`flex items-center gap-2 px-5 py-2.5 rounded-full border text-sm font-semibold transition-all duration-300 ${isActive
                                    ? tab.activeColor
                                    : 'bg-base-200 border-base-300 text-base-content/70 hover:border-base-content/30 hover:bg-base-300'
                                    }`}
                            >
                                {/* Platform Icon */}
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center bg-white ${isActive ? 'text-black' : 'text-base-content'}`}>
                                    {tab.icon}
                                </div>
                                {tab.label}
                                {/* Count Badge */}
                                <span className={`text-[10px] px-2 py-0.5 rounded-full ml-1 ${isActive ? tab.badgeColor : 'bg-base-300 text-base-content'}`}>
                                    {tab.count}
                                </span>
                            </button>
                        );
                    })}
                </div>

                {/* Grid Container for Cards */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                    >
                        {portfolioData[activeTab].map((item) => (
                            <motion.div
                                key={item.id}
                                variants={itemVariants}
                                className="bg-base-200 border border-base-300 rounded-[20px] overflow-hidden flex flex-col hover:-translate-y-1 hover:border-info/40 hover:shadow-2xl hover:shadow-base-300/10 transition-all duration-300 group"
                            >

                                {/* Image Placeholder Area (Replace with <img src={...} /> later) */}
                                <div className="w-full aspect-[16/10] bg-base-300 relative overflow-hidden border-b border-base-300 flex flex-col pt-4 px-4 pb-0">

                                    {/* Floating Badge */}
                                    <div className="absolute top-3 right-3 bg-base-100/90 backdrop-blur text-xs font-bold px-3 py-1.5 rounded-full border border-base-content/10 shadow-sm z-10">
                                        {item.badge}
                                    </div>

                                    {/* Faux Dashboard UI inside Placeholder */}
                                    <div className="w-full h-full bg-base-100 rounded-t-xl border border-b-0 border-base-300 shadow-sm p-4 relative overflow-hidden">
                                        {/* Watermark text effect representing "Emon Creative" overlay in your images */}
                                        <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] -rotate-12 pointer-events-none">
                                            <span className="text-4xl font-black tracking-widest text-base-content">EMON CREATIVE</span>
                                        </div>
                                        {/* Fake Dashboard lines */}
                                        <div className="flex gap-4 mb-4">
                                            <div className="h-2 w-1/3 bg-base-300 rounded"></div>
                                            <div className="h-2 w-1/4 bg-base-300 rounded"></div>
                                        </div>
                                        <div className="flex gap-2 h-16 mb-4">
                                            <div className="flex-1 bg-base-200 rounded-lg border border-base-300"></div>
                                            <div className="flex-1 bg-base-200 rounded-lg border border-base-300"></div>
                                            <div className="flex-1 bg-base-200 rounded-lg border border-base-300"></div>
                                        </div>
                                        <div className="w-full h-12 bg-base-200 rounded-t-lg border border-b-0 border-base-300 mt-auto"></div>
                                    </div>
                                </div>

                                {/* Content Area */}
                                <div className="p-5 flex-1 flex flex-col bg-base-200">
                                    <h4 className="font-bold text-[15px] mb-4 text-base-content line-clamp-1">
                                        {item.title}
                                    </h4>

                                    <div className="grid grid-cols-3 gap-2 mt-auto border-t border-base-300 pt-4">
                                        {item.stats.map((stat, idx) => (
                                            <div key={idx} className="flex flex-col">
                                                <span className="text-info font-bold text-sm md:text-base leading-none mb-1">
                                                    {stat.v}
                                                </span>
                                                <span className="text-[10px] md:text-xs font-medium text-base-content/60 leading-tight">
                                                    {stat.l}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                            </motion.div>
                        ))}
                    </motion.div>
                </AnimatePresence>

                {/* View More Button */}
                <div className="mt-12 flex justify-center">
                    <button className="btn btn-outline border-base-300 text-base-content hover:bg-base-200 hover:border-info rounded-full px-8 normal-case font-semibold bg-base-100 shadow-sm transition-transform hover:scale-105">
                        Load More Case Studies
                    </button>
                </div>

            </div>
        </section>
    );
};

export default PortfolioSection;