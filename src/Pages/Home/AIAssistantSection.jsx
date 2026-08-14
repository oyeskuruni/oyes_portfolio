import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router';

// --- KNOWLEDGE BASE FOR AUTO REPLIES ---
const botKnowledge = [
    {
        keywords: ["facebook ads", "fb ads", "how do they work"],
        response: "Facebook Ads work by targeting users based on their demographics, interests, and behaviors. I can help you set up complete campaigns, manage A/B testing, and optimize for the highest ROI!"
    },
    {
        keywords: ["google ads", "better: google", "which is better"],
        response: "It depends on your goal! Google Ads capture 'high-intent' users who are actively searching for your service, while Facebook Ads are great for building awareness and targeting specific demographics. Often, a mix of both works best."
    },
    {
        keywords: ["manychat", "automation", "help my business"],
        response: "ManyChat automates your conversations on Facebook, Instagram, and TikTok. It helps capture leads 24/7, answers common questions instantly, and guides users through your sales funnel without manual effort."
    },
    {
        keywords: ["tiktok", "tiktok ads"],
        response: "TikTok Ads are incredible for reaching Gen-Z and millennial audiences. We focus on engaging, viral-style Spark Ads and In-Feed videos to drive conversions."
    },
    {
        keywords: ["price", "cost", "pricing", "how much"],
        response: "My service packages are custom-tailored based on your business needs and ad spend. Please reach out via WhatsApp or Email below for a detailed quote!"
    }
];

const fallbackResponse = "That's a great question! I'm still learning, but Ali can answer this in detail. Feel free to reach out via WhatsApp or Email using the links below!";

const AIAssistantSection = () => {
    const [messages, setMessages] = useState([]);
    const [inputValue, setInputValue] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const chatEndRef = useRef(null);


    useEffect(() => {
        if (messages.length > 0 || isTyping) {
            chatEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
    }, [messages, isTyping]);

    // Handle sending a message
    const handleSendMessage = (text) => {
        if (!text.trim()) return;

        // 1. Add user message
        const newUserMsg = { sender: 'user', text: text };
        setMessages(prev => [...prev, newUserMsg]);
        setInputValue("");
        setIsTyping(true);

        // 2. Simulate AI processing time (1.5 seconds)
        setTimeout(() => {
            let aiResponse = fallbackResponse;
            const lowerText = text.toLowerCase();

            // Check for keyword matches in knowledge base
            for (const item of botKnowledge) {
                if (item.keywords.some(kw => lowerText.includes(kw))) {
                    aiResponse = item.response;
                    break;
                }
            }

            // 3. Add AI response
            setMessages(prev => [...prev, { sender: 'ai', text: aiResponse }]);
            setIsTyping(false);
        }, 1500);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') handleSendMessage(inputValue);
    };

    return (
        <section className="py-24 bg-base-100 text-base-content transition-colors duration-300 w-full flex justify-center">
            <div className="max-w-5xl w-full px-6 flex flex-col items-center">

                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                    className="text-center mb-10 space-y-4"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-info/30 bg-info/10 text-info text-sm font-semibold">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M12 8V4H8"></path><rect width="16" height="12" x="4" y="8" rx="2"></rect><path d="M2 14h2"></path><path d="M20 14h2"></path><path d="M15 13v2"></path><path d="M9 13v2"></path>
                        </svg>
                        AI-Powered Support
                    </div>

                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                        <span className="text-info">Oyes Creative</span> AI Assistant
                    </h2>

                    <p className="text-base-content/60 text-lg">
                        FAQ & Marketing Support — Ask me anything about our digital marketing services!
                    </p>
                </motion.div>

                {/* Chat Interface Container */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, delay: 0.2 }}
                    className="w-full max-w-4xl bg-base-200 border border-base-300 rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[600px]"
                >
                    {/* Top Bar */}
                    <div className="bg-base-300/50 border-b border-base-300 p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-info to-primary flex items-center justify-center text-white shadow-sm">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M12 8V4H8"></path><rect width="16" height="12" x="4" y="8" rx="2"></rect><path d="M2 14h2"></path><path d="M20 14h2"></path><path d="M15 13v2"></path><path d="M9 13v2"></path>
                                </svg>
                            </div>
                            <div>
                                <h3 className="font-bold text-sm">
                                    <span className="text-info">Oyes Creative</span> AI Assistant
                                </h3>
                                <p className="text-xs text-base-content/50">24/7 Live Support • Always Here to Help</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1.5">
                                <span className="w-2.5 h-2.5 rounded-full bg-success animate-pulse shadow-[0_0_8px_currentColor]"></span>
                                <span className="text-xs font-semibold text-success">Online</span>
                            </div>
                            <button className="text-base-content/50 hover:text-info transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>
                            </button>
                        </div>
                    </div>

                    {/* Chat Body (Scrollable) */}
                    <div className="flex-1 overflow-y-auto p-6 flex flex-col relative scroll-smooth">

                        {/* Initial Empty State showing Quick Replies */}
                        {messages.length === 0 && (
                            <div className="flex-1 flex flex-col items-center justify-center space-y-6 text-center animate-fade-in">
                                <div className="w-14 h-14 rounded-full bg-base-300 flex items-center justify-center text-info">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg">How can I help you today?</h4>
                                    <p className="text-base-content/60 text-sm max-w-md mx-auto mt-2">
                                        Ask me about Facebook Ads, Google Ads, TikTok Ads, ManyChat Automation, or any digital marketing questions!
                                    </p>
                                </div>

                                {/* Quick Reply Buttons */}
                                <div className="flex flex-col gap-3 w-full max-w-sm mt-4">
                                    <button onClick={() => handleSendMessage("What are Facebook Ads and how do they work?")} className="btn btn-sm btn-outline border-info/40 text-info hover:bg-info hover:text-white rounded-full normal-case font-normal">
                                        What are Facebook Ads and how do they work?
                                    </button>
                                    <button onClick={() => handleSendMessage("Which is better: Google Ads or Facebook Ads?")} className="btn btn-sm btn-outline border-info/40 text-info hover:bg-info hover:text-white rounded-full normal-case font-normal">
                                        Which is better: Google Ads or Facebook Ads?
                                    </button>
                                    <button onClick={() => handleSendMessage("How can ManyChat help my business?")} className="btn btn-sm btn-outline border-info/40 text-info hover:bg-info hover:text-white rounded-full normal-case font-normal">
                                        How can ManyChat help my business?
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Active Chat Conversation utilizing DaisyUI Chat components */}
                        <AnimatePresence>
                            {messages.map((msg, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    className={`chat ${msg.sender === 'user' ? 'chat-end' : 'chat-start'} mb-4`}
                                >
                                    <div className="chat-image avatar hidden sm:block">
                                        <div className={`w-10 rounded-full flex items-center justify-center ${msg.sender === 'user' ? 'bg-base-300 text-base-content' : 'bg-info text-white'}`}>
                                            {msg.sender === 'user' ? '👤' : '🤖'}
                                        </div>
                                    </div>
                                    <div className="chat-header text-xs text-base-content/50 mb-1">
                                        {msg.sender === 'user' ? 'You' : 'Emon AI'}
                                    </div>
                                    <div className={`chat-bubble ${msg.sender === 'user' ? 'chat-bubble-primary text-primary-content' : 'chat-bubble-info bg-info/10 text-base-content'}`}>
                                        {msg.text}
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>

                        {/* Typing Indicator */}
                        {isTyping && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="chat chat-start">
                                <div className="chat-image avatar hidden sm:block">
                                    <div className="w-10 rounded-full bg-info text-white flex items-center justify-center">🤖</div>
                                </div>
                                <div className="chat-bubble chat-bubble-info bg-info/10 flex items-center gap-1.5 w-16">
                                    <span className="w-2 h-2 bg-info rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                    <span className="w-2 h-2 bg-info rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                    <span className="w-2 h-2 bg-info rounded-full animate-bounce"></span>
                                </div>
                            </motion.div>
                        )}

                        {/* Invisible div to scroll to bottom */}
                        <div ref={chatEndRef} />
                    </div>

                    {/* Input Area */}
                    <div className="p-4 bg-base-300/30 border-t border-base-300">
                        <div className="flex items-center gap-2 relative">
                            <input
                                type="text"
                                placeholder="Ask about our services..."
                                className="input input-bordered w-full bg-base-100 pr-12 focus:outline-none focus:border-info"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyDown={handleKeyDown}
                                disabled={isTyping}
                            />
                            <button
                                onClick={() => handleSendMessage(inputValue)}
                                disabled={!inputValue.trim() || isTyping}
                                className="absolute right-2 top-1/2 -translate-y-1/2 btn btn-sm btn-circle btn-info text-white border-none shadow-sm disabled:opacity-50"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 -mr-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                            </button>
                        </div>
                        <p className="text-center text-[10px] text-base-content/40 mt-3 font-medium">
                            Powered by Simulated AI • Responds based on predefined knowledge
                        </p>
                    </div>
                </motion.div>

                {/* Footer Links */}
                <motion.div
                    initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, delay: 0.3 }}
                    className="mt-8 text-center space-y-2"
                >
                    <p className="text-base-content/70">Prefer to talk directly? Reach out anytime!</p>
                    <div className="flex items-center justify-center gap-3 text-info font-medium">
                        <Link to="https://web.whatsapp.com/" className="hover:text-primary transition-colors flex items-center gap-1">
                            Ask on WhatsApp <span>→</span>
                        </Link>
                        <span className="text-base-content/30">or</span>
                        <Link to="mdoyeskuruni72@gmail.com" className="hover:text-primary transition-colors flex items-center gap-1">
                            Email Me <span>→</span>
                        </Link>

                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default AIAssistantSection;