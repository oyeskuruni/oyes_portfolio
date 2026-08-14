import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// --- MOCK DATA ---
const tags = [
    "All", "AI Advertising", "Advertising", "Analytics", "Branding", "CRO",
    "Content Strategy", "Digital Marketing", "Google Ads", "Meta Ads",
    "Neuromarketing", "Psychology", "SEO", "Social Media Ads", "Strategy",
    "Technology", "TikTok Ads", "Tracking & Analytics"
];

const articles = [
    {
        id: 1,
        title: "ChatGPT Ads in 2026: The Complete Guide for USA Businesses to Win on AI Search",
        tag: "AI Advertising",
        tagColor: "bg-teal-400 text-teal-950",
        readTime: "9 min",
        views: 187,
        likes: 64,
        imagePlaceholder: "bg-gradient-to-br from-teal-900 via-base-300 to-blue-900",
        summary: "ChatGPT Ads is OpenAI's new advertising platform reshaping how 800M+ weekly users discover products. Learn how it works, current pilot status, targeting, pricing signals, and how to be first-mover ready for your business.",
        excerpt: "ChatGPT now has more than 800 million weekly active users — and in 2025-2026, OpenAI began turning that massive audience into a brand-new advertising channel. ChatGPT Ads is the mo...",
        author: {
            name: "Ali Ahammad Emon",
            role: "AI-Driven Digital Marketer | Helping global businesses launch and scale on Meta, Google, TikTok, and now ChatGPT Ads."
        }
    },
    {
        id: 2,
        title: "Digital Marketing Tracking: What It Is, Why It Matters & How to Set It Up",
        tag: "Tracking & Analytics",
        tagColor: "bg-blue-500 text-white",
        readTime: "5 min",
        views: 980,
        likes: 67,
        imagePlaceholder: "bg-gradient-to-br from-blue-900 via-base-300 to-indigo-900",
        summary: "Tracking is the backbone of any successful digital marketing campaign. Without accurate data collection, you are essentially flying blind.",
        excerpt: "In this comprehensive guide, we cover the essentials of setting up Meta Pixels, Google Analytics 4 (GA4), Conversion APIs, and Server-Side tracking to ensure 100% data accuracy in a post-iOS 14 world...",
        author: {
            name: "Ali Ahammad Emon",
            role: "AI-Driven Digital Marketer & Tracking Specialist"
        }
    }
];

const BlogInsightsSection = () => {
    // States
    const [searchQuery, setSearchQuery] = useState('');
    const [activeTag, setActiveTag] = useState('All');
    const [expandedId, setExpandedId] = useState(null);
    const [selectedArticle, setSelectedArticle] = useState(null); // For Modal

    // Prevent background scrolling when modal is open
    useEffect(() => {
        if (selectedArticle) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => { document.body.style.overflow = 'unset'; };
    }, [selectedArticle]);

    // Filter Logic
    const filteredArticles = articles.filter(article => {
        const matchesTag = activeTag === 'All' || article.tag === activeTag;
        const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesTag && matchesSearch;
    });

    return (
        <section className="py-24 bg-base-100 text-base-content min-h-screen transition-colors duration-300">
            <div className="max-w-4xl mx-auto px-6 flex flex-col items-center">

                {/* --- SEARCH BAR --- */}
                <div className="w-full max-w-2xl mb-8 relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-base-content/40">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                    <input
                        type="text"
                        placeholder="Search articles..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-base-200 border border-base-300 rounded-full py-3.5 pl-12 pr-6 text-sm focus:outline-none focus:border-info focus:ring-1 focus:ring-info transition-all shadow-inner"
                    />
                </div>

                {/* --- TAGS FILTER --- */}
                <div className="w-full flex flex-wrap justify-center items-center gap-2 mb-16">
                    {tags.map((tag) => (
                        <button
                            key={tag}
                            onClick={() => setActiveTag(tag)}
                            className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all duration-300 ${activeTag === tag
                                ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20'
                                : 'bg-base-200/50 text-base-content/70 border-base-300 hover:border-info/50 hover:text-base-content'
                                }`}
                        >
                            {tag}
                        </button>
                    ))}
                </div>

                {/* --- HEADER --- */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                    className="text-center mb-10 w-full"
                >
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                        Latest <span className="text-info">Insights</span>
                    </h2>
                    <p className="text-base-content/60 text-sm md:text-base">
                        Dive deep into marketing strategies, psychological insights, and growth tactics.
                    </p>
                </motion.div>

                {/* --- ARTICLES LIST (Accordion) --- */}
                <div className="w-full space-y-4">
                    <AnimatePresence>
                        {filteredArticles.length > 0 ? (
                            filteredArticles.map((article) => {
                                const isExpanded = expandedId === article.id;

                                return (
                                    <motion.div
                                        layout
                                        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
                                        key={article.id}
                                        onClick={() => !isExpanded && setExpandedId(article.id)}
                                        className={`group w-full bg-base-200 border border-base-300 rounded-[20px] transition-all duration-300 overflow-hidden ${isExpanded ? 'p-6 md:p-8 shadow-2xl shadow-base-300/20' : 'p-5 md:p-6 cursor-pointer hover:border-info/40'
                                            }`}
                                    >
                                        <div className="flex justify-between items-start gap-4 mb-4">
                                            <div className="flex flex-wrap items-center gap-3 text-[11px] md:text-xs font-medium text-base-content/60">
                                                <span className={`px-3 py-1 rounded-full font-bold ${article.tagColor}`}>{article.tag}</span>
                                                <div className="flex items-center gap-1"><svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>{article.readTime}</div>
                                                <div className="flex items-center gap-1"><svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>{article.views}</div>
                                                <div className="flex items-center gap-1"><svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>{article.likes}</div>
                                            </div>

                                            {/* Collapse or Expand Arrow */}
                                            {isExpanded ? (
                                                <button onClick={(e) => { e.stopPropagation(); setExpandedId(null); }} className="w-8 h-8 shrink-0 rounded-full bg-blue-500 text-white flex items-center justify-center hover:bg-blue-600 transition-colors">
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" /></svg>
                                                </button>
                                            ) : (
                                                <div className="w-8 h-8 shrink-0 rounded-full bg-base-300 flex items-center justify-center group-hover:bg-info/20 group-hover:text-info transition-colors">
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
                                                </div>
                                            )}
                                        </div>

                                        <motion.h3 layout="position" className={`font-bold leading-tight transition-colors ${isExpanded ? 'text-2xl md:text-3xl text-emerald-400 mb-6' : 'text-lg md:text-xl group-hover:text-info'}`}>
                                            {article.title}
                                        </motion.h3>

                                        {/* Expanded Content */}
                                        <AnimatePresence>
                                            {isExpanded && (
                                                <motion.div
                                                    initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3, ease: "easeInOut" }}
                                                    className="overflow-hidden"
                                                >
                                                    <div className={`w-full aspect-video rounded-2xl mb-6 ${article.imagePlaceholder} flex items-center justify-center relative overflow-hidden border border-base-300`}>
                                                        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-teal-400 via-transparent to-transparent blur-2xl"></div>
                                                        <span className="text-base-content/50 font-bold tracking-widest text-xl z-10">[ AI / BRAIN IMAGE ]</span>
                                                    </div>
                                                    <p className="font-bold text-base-content text-base md:text-lg leading-relaxed mb-4">{article.summary}</p>
                                                    <p className="text-base-content/70 text-sm md:text-base leading-relaxed mb-6">{article.excerpt}</p>
                                                    <button onClick={() => setSelectedArticle(article)} className="btn border-none bg-gradient-to-r from-teal-400 to-cyan-400 text-teal-950 hover:opacity-90 rounded-full px-8 capitalize font-bold shadow-lg shadow-teal-500/20">
                                                        Read Full Article
                                                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                                                    </button>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>
                                );
                            })
                        ) : (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-12 text-center text-base-content/50">
                                No insights found matching your criteria.
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* --- FULL ARTICLE MODAL POPUP --- */}
            <AnimatePresence>
                {selectedArticle && (
                    <div className="fixed inset-0 z-50 flex justify-center items-end sm:items-center sm:p-6 md:p-12">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedArticle(null)} className="absolute inset-0 bg-black/80 backdrop-blur-sm cursor-pointer" />

                        <motion.div
                            initial={{ opacity: 0, y: 100, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 100, scale: 0.95 }} transition={{ duration: 0.4, ease: "easeOut" }}
                            className="relative w-full max-w-4xl bg-base-200 h-[90vh] sm:h-auto sm:max-h-[85vh] rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-base-300 z-10"
                        >
                            <button onClick={() => setSelectedArticle(null)} className="absolute top-4 right-4 w-10 h-10 bg-black/50 hover:bg-black/80 text-white rounded-full flex items-center justify-center backdrop-blur-md z-20 transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>

                            <div className="overflow-y-auto w-full h-full pb-16 custom-scrollbar">
                                <div className={`w-full h-64 md:h-96 ${selectedArticle.imagePlaceholder} relative flex items-center justify-center`}>
                                    <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-teal-400 via-transparent to-transparent blur-2xl"></div>
                                    <span className="text-base-content/50 font-bold tracking-widest text-2xl z-10">[ FULL HERO IMAGE ]</span>
                                    <div className={`absolute bottom-4 left-6 px-3 py-1 rounded-full font-bold text-xs shadow-lg ${selectedArticle.tagColor}`}>{selectedArticle.tag}</div>
                                </div>

                                <div className="p-6 md:p-10 max-w-3xl mx-auto">
                                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-base-300 pb-4 mb-6 text-xs md:text-sm text-base-content/60 font-medium">
                                        <div className="flex gap-4">
                                            <div className="flex items-center gap-1.5"><svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>{selectedArticle.readTime} read</div>
                                            <div className="flex items-center gap-1.5"><svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>{selectedArticle.views} Views</div>
                                            <div className="flex items-center gap-1.5 text-info"><svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>{selectedArticle.likes}</div>
                                        </div>
                                    </div>

                                    <h1 className="text-3xl md:text-4xl font-bold text-emerald-400 leading-tight mb-6">{selectedArticle.title}</h1>

                                    <div className="flex items-center gap-4 bg-base-300/30 p-4 rounded-xl border border-base-300 mb-8">
                                        <div className="w-12 h-12 rounded-full bg-base-300 border-2 border-emerald-400 shrink-0 flex items-center justify-center overflow-hidden"><span className="font-bold text-lg">AE</span></div>
                                        <div>
                                            <h4 className="font-bold text-base-content">{selectedArticle.author.name}</h4>
                                            <p className="text-xs text-base-content/60 leading-relaxed max-w-xl">{selectedArticle.author.role}</p>
                                        </div>
                                    </div>

                                    <div className="space-y-6 text-base-content/80 text-[15px] md:text-base leading-relaxed">
                                        <p>{selectedArticle.summary}</p>
                                        <p>{selectedArticle.excerpt} (Here you will render the full HTML/Markdown body of the blog post in your actual database).</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

        </section>
    );
};

export default BlogInsightsSection;