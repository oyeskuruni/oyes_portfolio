import React from 'react';
import { motion } from 'framer-motion';

const PrivacyPolicyContent = () => {
    // Animation variants for staggered entrance
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
    };

    return (
        <section className="w-full pb-24 bg-base-100 transition-colors duration-300">
            <div className="max-w-4xl mx-auto px-6">

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="flex flex-col gap-6"
                >

                    {/* 1. Introduction */}
                    <motion.div variants={itemVariants} className="bg-base-200 border border-base-300 rounded-xl p-6 shadow-sm hover:border-base-content/20 transition-colors">
                        <h2 className="flex items-center gap-3 text-lg font-bold mb-3">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            Introduction
                        </h2>
                        <p className="text-sm md:text-[15px] text-base-content/70 leading-relaxed">
                            This website is operated by <strong className="text-base-content">Oyes Kuruni</strong>, a professional digital marketer. We value your privacy and are committed to protecting your personal information.
                        </p>
                    </motion.div>

                    {/* 2. Information We Collect */}
                    <motion.div variants={itemVariants} className="bg-base-200 border border-base-300 rounded-xl p-6 shadow-sm hover:border-base-content/20 transition-colors">
                        <h2 className="flex items-center gap-3 text-lg font-bold mb-3">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 10h16M4 14h16M4 18h16" /></svg>
                            Information We Collect
                        </h2>
                        <p className="text-sm md:text-[15px] text-base-content/70 mb-3">
                            When you use our website or contact us, we may collect:
                        </p>
                        <ul className="list-disc pl-5 space-y-1.5 text-sm md:text-[15px] text-base-content/70 mb-4 marker:text-base-content/40">
                            <li>Name, email address, phone/WhatsApp number</li>
                            <li>Messages submitted via contact forms</li>
                            <li>Technical data (IP address, browser type, device info)</li>
                        </ul>
                        <div className="flex items-start gap-2 text-xs md:text-sm text-emerald-500 font-medium">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                            We never collect passwords, bank details, or sensitive financial information.
                        </div>
                    </motion.div>

                    {/* 3. How We Use Your Data */}
                    <motion.div variants={itemVariants} className="bg-base-200 border border-base-300 rounded-xl p-6 shadow-sm hover:border-base-content/20 transition-colors">
                        <h2 className="flex items-center gap-3 text-lg font-bold mb-3">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                            How We Use Your Data
                        </h2>
                        <ul className="list-disc pl-5 space-y-1.5 text-sm md:text-[15px] text-base-content/70 mb-4 marker:text-base-content/40">
                            <li>To communicate with you and provide services</li>
                            <li>To improve our website and marketing performance</li>
                            <li>For advertising, analytics, and remarketing purposes</li>
                        </ul>
                        <div className="flex items-start gap-2 text-xs md:text-sm text-blue-500 font-medium">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                            Your data is never sold or shared without authorization.
                        </div>
                    </motion.div>

                    {/* 4. Tracking & Analytics */}
                    <motion.div variants={itemVariants} className="bg-base-200 border border-base-300 rounded-xl p-6 shadow-sm hover:border-base-content/20 transition-colors">
                        <h2 className="flex items-center gap-3 text-lg font-bold mb-3">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" /><path strokeLinecap="round" strokeLinejoin="round" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" /></svg>
                            Tracking & Analytics
                        </h2>
                        <p className="text-sm md:text-[15px] text-base-content/70 leading-relaxed">
                            We may use third-party tools including Facebook Pixel, Conversion API (CAPI), Google Analytics (GA4), Google Tag Manager (GTM), and Microsoft Clarity to understand user behavior and optimize marketing performance.
                        </p>
                    </motion.div>

                    {/* 5. Cookies */}
                    <motion.div variants={itemVariants} className="bg-base-200 border border-base-300 rounded-xl p-6 shadow-sm hover:border-base-content/20 transition-colors">
                        <h2 className="flex items-center gap-3 text-lg font-bold mb-3">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v.01M15 12v.01M9 14v.01M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" /></svg>
                            Cookies
                        </h2>
                        <p className="text-sm md:text-[15px] text-base-content/70 leading-relaxed">
                            We use cookies to enhance user experience, analyze traffic, and support marketing campaigns. You can disable cookies through your browser settings.
                        </p>
                    </motion.div>

                    {/* 6. Data Security */}
                    <motion.div variants={itemVariants} className="bg-base-200 border border-base-300 rounded-xl p-6 shadow-sm hover:border-base-content/20 transition-colors">
                        <h2 className="flex items-center gap-3 text-lg font-bold mb-3">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                            Data Security
                        </h2>
                        <p className="text-sm md:text-[15px] text-base-content/70 leading-relaxed">
                            We take reasonable measures to protect your data. However, no online system is 100% secure.
                        </p>
                    </motion.div>

                    {/* 7. Third-Party Services */}
                    <motion.div variants={itemVariants} className="bg-base-200 border border-base-300 rounded-xl p-6 shadow-sm hover:border-base-content/20 transition-colors">
                        <h2 className="flex items-center gap-3 text-lg font-bold mb-3">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                            Third-Party Services
                        </h2>
                        <p className="text-sm md:text-[15px] text-base-content/70 leading-relaxed">
                            We may use services from Meta, Google, TikTok, and WhatsApp. Their respective privacy policies apply.
                        </p>
                    </motion.div>

                    {/* 8. Your Rights */}
                    <motion.div variants={itemVariants} className="bg-base-200 border border-base-300 rounded-xl p-6 shadow-sm hover:border-base-content/20 transition-colors">
                        <h2 className="flex items-center gap-3 text-lg font-bold mb-3">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-rose-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                            Your Rights
                        </h2>
                        <p className="text-sm md:text-[15px] text-base-content/70 leading-relaxed">
                            You have the right to request access to your data, request deletion of your data, and opt-out of marketing communications.
                        </p>
                    </motion.div>

                    {/* 9. Contact Us */}
                    <motion.div variants={itemVariants} className="bg-base-200 border border-base-300 rounded-xl p-6 shadow-sm hover:border-base-content/20 transition-colors">
                        <h2 className="flex items-center gap-3 text-lg font-bold mb-3">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                            Contact Us
                        </h2>
                        <p className="text-sm md:text-[15px] text-base-content/70 mb-4">
                            For privacy-related inquiries:
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 text-sm font-medium">
                            <a href="mailto:contact.mdoyeskuruni72@gmail.com" className="flex items-center gap-2 text-blue-500 hover:text-blue-400 transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" /></svg>
                                mdoyeskuruni72@gmail.com
                            </a>
                            <a href="tel:+8801327801735" className="flex items-center gap-2 text-blue-500 hover:text-blue-400 transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                +8801749-392608
                            </a>
                        </div>
                    </motion.div>

                </motion.div>

                {/* Footer Note */}
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    viewport={{ once: true }}
                    className="text-center text-xs text-base-content/40 mt-12"
                >
                    This policy may be updated at any time without prior notice.
                </motion.p>

            </div>
        </section>
    );
};

export default PrivacyPolicyContent;