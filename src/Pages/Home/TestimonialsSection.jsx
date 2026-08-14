import React from 'react';
import { motion } from 'framer-motion';

// --- MOCK TESTIMONIAL DATA ---
const testimonials = [
    {
        id: 1,
        name: "Sarah Jenkins",
        role: "E-commerce Founder",
        country: "🇺🇸 USA",
        text: "Ali's expertise in Facebook Ads completely transformed our ROAS. We went from breaking even to a 4x return within just two months. His data-driven approach is unmatched.",
    },
    {
        id: 2,
        name: "David Chen",
        role: "Marketing Director",
        country: "🇨🇦 Canada",
        text: "Outstanding results with TikTok Ads! Ali knows exactly how to reach the right audience for our brand. Our customer acquisition cost dropped by 40%.",
    },
    {
        id: 3,
        name: "Elena Rodriguez",
        role: "Agency Owner",
        country: "🇪🇸 Spain",
        text: "I've outsourced my client's Google Ads to Ali, and the performance has been exceptional. He is reliable, strategic, and always delivers on time.",
    },
    {
        id: 4,
        name: "Liam O'Connor",
        role: "SaaS Founder",
        country: "🇬🇧 UK",
        text: "The ManyChat automation Ali built has saved us countless hours and streamlined our lead generation process. Highly recommend his services!",
    },
    {
        id: 5,
        name: "Aisha Rahman",
        role: "Boutique Owner",
        country: "🇦🇪 UAE",
        text: "From strategy to execution, Ali delivers excellence. Our YouTube campaigns performed beyond our expectations, bringing in highly qualified leads.",
    },
    {
        id: 6,
        name: "Marcus Schmidt",
        role: "Startup CEO",
        country: "🇩🇪 Germany",
        text: "His overall business audit opened my eyes to bottlenecks I didn't even know existed. The actionable steps provided immediate ROI.",
    },
    {
        id: 7,
        name: "Chloe Dubois",
        role: "Brand Manager",
        country: "🇫🇷 France",
        text: "The AI video content Ali produced for us was phenomenal. It resonated perfectly with our target audience and boosted our engagement metrics.",
    },
    {
        id: 8,
        name: "Ravi Patel",
        role: "Tech Entrepreneur",
        country: "🇮🇳 India",
        text: "Ali's tracking setup using GTM and GA4 gave us crystal clear attribution across all channels. We finally know exactly where our sales are coming from.",
    },
    {
        id: 9,
        name: "Yuki Tanaka",
        role: "Retail Director",
        country: "🇯🇵 Japan",
        text: "His attention to detail and data analysis skills are top-tier. Very satisfied with the Google Shopping Ads campaign results.",
    },
    {
        id: 10,
        name: "Mateo Silva",
        role: "App Developer",
        country: "🇧🇷 Brazil",
        text: "We used Ali for App Install campaigns on Facebook and Instagram. Cost per install dropped significantly while user retention increased.",
    },
    {
        id: 11,
        name: "Sophie Laurent",
        role: "Local Business Owner",
        country: "🇨🇭 Switzerland",
        text: "The Facebook Page SEO and setup were done professionally and quickly. We saw an immediate increase in organic local reach.",
    },
    {
        id: 12,
        name: "Omar Hassan",
        role: "Course Creator",
        country: "🇪🇬 Egypt",
        text: "Ali helped me scale my online course using neuro-marketing strategies in our ad copy. The conversion rates have never been higher.",
    }
];

// Split data for two rows
const row1 = testimonials.slice(0, 6);
const row2 = testimonials.slice(6, 12);

const TestimonialsSection = () => {
    return (
        <section className="py-24 bg-base-100 text-base-content overflow-hidden relative transition-colors duration-300">

            {/* Header Section */}
            <div className="max-w-4xl mx-auto px-6 mb-16 flex flex-col items-center text-center space-y-6">

                {/* Top Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-warning/30 bg-warning/10 text-warning text-xs font-bold uppercase tracking-wider"
                >
                    <span className="text-sm">⭐</span> 65+ Client Reviews
                </motion.div>

                {/* Title */}
                <motion.h2
                    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, delay: 0.1 }}
                    className="text-4xl md:text-5xl font-bold tracking-tight"
                >
                    What My <span className="text-info">Clients</span> Say
                </motion.h2>

                {/* Subtitle */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, delay: 0.2 }}
                    className="text-base-content/60 text-lg max-w-2xl"
                >
                    Trusted by 65+ clients across 30+ countries. Here is what they have to say about working with me.
                </motion.p>

                {/* Stats Row */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, delay: 0.3 }}
                    className="flex flex-wrap justify-center gap-4 text-sm font-medium pt-2"
                >
                    <div className="flex items-center gap-2 bg-base-200 border border-base-300 px-4 py-2 rounded-lg">
                        <span className="text-warning">⭐⭐⭐⭐⭐</span>
                        <span>5.0 Average Rating</span>
                    </div>
                    <div className="flex items-center gap-2 bg-base-200 border border-base-300 px-4 py-2 rounded-lg">
                        <span className="text-success">✔</span>
                        <span>100% Verified Clients</span>
                    </div>
                    <div className="flex items-center gap-2 bg-base-200 border border-base-300 px-4 py-2 rounded-lg">
                        <span className="text-info">🌍</span>
                        <span>30+ Countries</span>
                    </div>
                </motion.div>

                {/* CTA Button */}
                <motion.button
                    initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, delay: 0.4 }}
                    className="btn btn-info text-white rounded-xl px-8 mt-4 shadow-lg shadow-info/20"
                >
                    All 65+ Reviews
                </motion.button>
            </div>

            {/* Marquee Rows Container */}
            <div className="w-full relative flex flex-col gap-6">

                {/* Gradient fades for the edges of the screen */}
                <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-base-100 to-transparent z-10 pointer-events-none"></div>
                <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-base-100 to-transparent z-10 pointer-events-none"></div>

                {/* ROW 1: Scrolling Left */}
                <div className="flex overflow-hidden">
                    <motion.div
                        className="flex gap-6 min-w-max"
                        animate={{ x: ["0%", "-50%"] }}
                        transition={{ duration: 40, ease: "linear", repeat: Infinity }}
                    >
                        {/* Render array twice to create a seamless infinite loop */}
                        {[...row1, ...row1].map((testimonial, idx) => (
                            <TestimonialCard key={`r1-${idx}`} data={testimonial} />
                        ))}
                    </motion.div>
                </div>

                {/* ROW 2: Scrolling Right */}
                <div className="flex overflow-hidden">
                    <motion.div
                        className="flex gap-6 min-w-max"
                        animate={{ x: ["-50%", "0%"] }}
                        transition={{ duration: 45, ease: "linear", repeat: Infinity }}
                    >
                        {/* Render array twice to create a seamless infinite loop */}
                        {[...row2, ...row2].map((testimonial, idx) => (
                            <TestimonialCard key={`r2-${idx}`} data={testimonial} />
                        ))}
                    </motion.div>
                </div>

            </div>
        </section>
    );
};

// --- INDIVIDUAL CARD COMPONENT ---
const TestimonialCard = ({ data }) => {
    return (
        <div className="bg-base-200 border border-base-300 w-[380px] p-6 rounded-2xl shrink-0 flex flex-col hover:border-info/50 transition-colors duration-300">

            {/* Card Header */}
            <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                    {/* Avatar (Using Initials placeholder) */}
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-info to-primary text-white flex items-center justify-center font-bold text-sm shadow-sm">
                        {data.name.charAt(0)}
                    </div>
                    <div>
                        <h4 className="font-bold text-sm">{data.name}</h4>
                        <p className="text-xs text-base-content/50">{data.role}</p>
                    </div>
                </div>
                {/* Country */}
                <div className="text-xs font-medium text-base-content/70 bg-base-100 px-2.5 py-1 rounded-md border border-base-300">
                    {data.country}
                </div>
            </div>

            {/* Card Body */}
            <div className="flex-1 mb-6">
                <p className="text-sm leading-relaxed text-base-content/80">
                    "{data.text}"
                </p>
            </div>

            {/* Card Footer */}
            <div className="flex justify-between items-center pt-4 border-t border-base-300/50">
                <div className="flex text-warning text-sm">
                    ⭐⭐⭐⭐⭐
                </div>
                <div className="flex items-center gap-1 text-xs text-base-content/50 font-medium">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 text-success" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Verified Client
                </div>
            </div>

        </div>
    );
};

export default TestimonialsSection;