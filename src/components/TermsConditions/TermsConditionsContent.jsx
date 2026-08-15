import React from 'react';
import { motion } from 'framer-motion';

const TermsConditionsContent = () => {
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

                    {/* 1. Acceptance of Terms */}
                    <motion.div variants={itemVariants} className="bg-base-200 border border-base-300 rounded-xl p-6 shadow-sm hover:border-base-content/20 transition-colors">
                        <h2 className="flex items-center gap-3 text-lg font-bold mb-3">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                            Acceptance of Terms
                        </h2>
                        <p className="text-sm md:text-[15px] text-base-content/70 leading-relaxed">
                            By using this website or contacting us, you agree to these terms and conditions.
                        </p>
                    </motion.div>

                    {/* 2. Services Offered */}
                    <motion.div variants={itemVariants} className="bg-base-200 border border-base-300 rounded-xl p-6 shadow-sm hover:border-base-content/20 transition-colors">
                        <h2 className="flex items-center gap-3 text-lg font-bold mb-3">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                            Services Offered
                        </h2>
                        <ul className="list-disc pl-5 space-y-1.5 text-sm md:text-[15px] text-base-content/70 mb-4 marker:text-base-content/40">
                            <li>Facebook & Instagram Ads (setup, management, optimization)</li>
                            <li>Google, YouTube & TikTok Ads management</li>
                            <li>Tracking setup (Pixel, CAPI, GA4, GTM, etc.)</li>
                            <li>ManyChat Automation services</li>
                        </ul>
                        <p className="text-xs md:text-sm text-base-content/50 italic">Service scope varies by project.</p>
                    </motion.div>

                    {/* 3. No Guarantee of Results */}
                    <motion.div variants={itemVariants} className="bg-base-200 border border-orange-500/30 rounded-xl p-6 shadow-sm hover:border-orange-500/60 transition-colors">
                        <h2 className="flex items-center gap-3 text-lg font-bold mb-3">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                            No Guarantee of Results
                        </h2>
                        <p className="text-sm md:text-[15px] text-base-content/70 leading-relaxed mb-3">
                            Digital marketing results depend on various factors including budget, product, market conditions, platform algorithms, and client cooperation.
                        </p>
                        <div className="flex items-start gap-2 text-xs md:text-sm text-orange-500 font-medium">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                            We do not guarantee specific sales, leads, or revenue outcomes.
                        </div>
                    </motion.div>

                    {/* 4. Advance Payment Policy */}
                    <motion.div variants={itemVariants} className="bg-base-200 border border-emerald-500/30 rounded-xl p-6 shadow-sm hover:border-emerald-500/60 transition-colors">
                        <h2 className="flex items-center gap-3 text-lg font-bold mb-3">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                            Advance Payment Policy
                        </h2>
                        <ul className="list-disc pl-5 space-y-1.5 text-sm md:text-[15px] text-base-content/70 mb-4 marker:text-base-content/40">
                            <li><strong className="text-base-content">50% - 100% advance payment</strong> required before work begins.</li>
                            <li>Work will not start without advance payment.</li>
                            <li>Advance amount varies based on project scope.</li>
                        </ul>
                        <div className="flex items-start gap-2 text-xs md:text-sm text-red-500 font-medium">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                            Advance payments are non-refundable once work has started.
                        </div>
                    </motion.div>

                    {/* 5. Client Responsibilities */}
                    <motion.div variants={itemVariants} className="bg-base-200 border border-base-300 rounded-xl p-6 shadow-sm hover:border-base-content/20 transition-colors">
                        <h2 className="flex items-center gap-3 text-lg font-bold mb-3">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                            Client Responsibilities
                        </h2>
                        <ul className="list-disc pl-5 space-y-1.5 text-sm md:text-[15px] text-base-content/70 mb-4 marker:text-base-content/40">
                            <li>Provide accurate information and necessary account access.</li>
                            <li>Comply with platform policies.</li>
                        </ul>
                        <p className="text-xs md:text-sm text-base-content/50 italic">We are not responsible for account bans or restrictions caused by client errors.</p>
                    </motion.div>

                    {/* 6. Payment Terms */}
                    <motion.div variants={itemVariants} className="bg-base-200 border border-base-300 rounded-xl p-6 shadow-sm hover:border-base-content/20 transition-colors">
                        <h2 className="flex items-center gap-3 text-lg font-bold mb-3">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
                            Payment Terms
                        </h2>
                        <ul className="list-disc pl-5 space-y-1.5 text-sm md:text-[15px] text-base-content/70 marker:text-base-content/40">
                            <li>Service fees are paid in advance.</li>
                            <li>Ad spend is paid directly to Meta, Google, or TikTok by the client.</li>
                            <li>Ad spend is not included in our service fees.</li>
                        </ul>
                    </motion.div>

                    {/* 7. Late Payment Policy */}
                    <motion.div variants={itemVariants} className="bg-base-200 border border-orange-500/30 rounded-xl p-6 shadow-sm hover:border-orange-500/60 transition-colors">
                        <h2 className="flex items-center gap-3 text-lg font-bold mb-3">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            Late Payment Policy
                        </h2>
                        <p className="text-sm md:text-[15px] text-base-content/70 mb-3">
                            To ensure uninterrupted service, we kindly request all payments to be made on time. In case of any delay, please note the following:
                        </p>
                        <ul className="list-disc pl-5 space-y-1.5 text-sm md:text-[15px] text-base-content/70 mb-4 marker:text-base-content/40">
                            <li>If a payment delay is expected, please inform us in advance with a valid reason so we can plan accordingly.</li>
                            <li>We will continue to provide campaign support for up to <strong className="text-base-content">1 month</strong> during the delay period.</li>
                            <li>After 1 month, regular campaign updates and optimization will be paused until payment is cleared.</li>
                            <li>If payment remains outstanding for more than <strong className="text-base-content">2 months</strong>, appropriate measures may be taken to resolve the matter.</li>
                        </ul>
                        <p className="text-xs md:text-sm text-orange-500 font-medium">
                            We appreciate your cooperation — timely payments help us deliver the best results for your business.
                        </p>
                    </motion.div>

                    {/* 8. Refund & Cancellation */}
                    <motion.div variants={itemVariants} className="bg-base-200 border border-red-500/30 rounded-xl p-6 shadow-sm hover:border-red-500/60 transition-colors">
                        <h2 className="flex items-center gap-3 text-lg font-bold mb-3">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" /></svg>
                            Refund & Cancellation
                        </h2>
                        <ul className="list-disc pl-5 space-y-1.5 text-sm md:text-[15px] text-base-content/70 marker:text-base-content/40">
                            <li>No refunds after work has started.</li>
                            <li>Cancellations must be communicated in advance.</li>
                        </ul>
                    </motion.div>

                    {/* 9. Content Ownership */}
                    <motion.div variants={itemVariants} className="bg-base-200 border border-base-300 rounded-xl p-6 shadow-sm hover:border-base-content/20 transition-colors">
                        <h2 className="flex items-center gap-3 text-lg font-bold mb-3">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                            Content Ownership
                        </h2>
                        <p className="text-sm md:text-[15px] text-base-content/70 leading-relaxed">
                            All website content and branding belong to Oyes Kuruni. Clients retain ownership of their brand content.
                        </p>
                    </motion.div>

                    {/* 10. Service Termination */}
                    <motion.div variants={itemVariants} className="bg-base-200 border border-base-300 rounded-xl p-6 shadow-sm hover:border-base-content/20 transition-colors">
                        <h2 className="flex items-center gap-3 text-lg font-bold mb-3">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" /></svg>
                            Service Termination
                        </h2>
                        <p className="text-sm md:text-[15px] text-base-content/70 leading-relaxed">
                            We reserve the right to terminate services in cases of terms violation, payment issues, or illegal/unethical activities.
                        </p>
                    </motion.div>

                    {/* 11. Limitation of Liability */}
                    <motion.div variants={itemVariants} className="bg-base-200 border border-base-300 rounded-xl p-6 shadow-sm hover:border-base-content/20 transition-colors">
                        <h2 className="flex items-center gap-3 text-lg font-bold mb-3">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                            Limitation of Liability
                        </h2>
                        <p className="text-sm md:text-[15px] text-base-content/70 leading-relaxed">
                            We are not liable for business losses, financial issues, or platform algorithm/policy changes. Service usage is at client's own risk.
                        </p>
                    </motion.div>

                    {/* 12. Contact Us */}
                    <motion.div variants={itemVariants} className="bg-base-200 border border-base-300 rounded-xl p-6 shadow-sm hover:border-base-content/20 transition-colors">
                        <h2 className="flex items-center gap-3 text-lg font-bold mb-3">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                            Contact Us
                        </h2>
                        <p className="text-sm md:text-[15px] text-base-content/70 mb-4">
                            For any inquiries:
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 text-sm font-medium">
                            <a href="mailto:contact.mdoyeskuruni72@gmail.com" className="flex items-center gap-2 text-blue-500 hover:text-blue-400 transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" /></svg>
                                mdoyeskuruni72@gmail.com
                            </a>
                            <a href="tel:+8801327801735" className="flex items-center gap-2 text-blue-500 hover:text-blue-400 transition-colors">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                +8801749392608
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
                    These terms may be updated at any time without prior notice.
                </motion.p>

            </div>
        </section>
    );
};

export default TermsConditionsContent;