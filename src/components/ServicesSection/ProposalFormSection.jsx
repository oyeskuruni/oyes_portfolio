import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';

const servicesList = [
    { id: 'meta', label: 'Meta Ads (FB & Instagram)', icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg> },
    { id: 'google', label: 'Google Ads', icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg> },
    { id: 'youtube', label: 'YouTube Ads', icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg> },
    { id: 'tiktok', label: 'TikTok Ads', icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path></svg> },
    { id: 'tracking', label: 'Tracking Setup (Pixel / GA4 / GTM)', icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg> },
    { id: 'strategy', label: 'Marketing Strategy & Consultation', icon: <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg> },
];

const budgetOptions = ['$300', '$1,000', '$2,500', '$5,000', '$10,000+', 'Others'];

const ProposalFormSection = () => {
    const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm({
        defaultValues: {
            services: [],
            businessType: 'New Business',
            budget: '$1,000',
            businessName: '',
            industry: '',
            location: '',
            details: ''
        }
    });

    // Watch fields for dynamic styling & logic
    const selectedServices = watch('services');
    const selectedBusinessType = watch('businessType');
    const selectedBudget = watch('budget');

    // Logic: Unlock bonus if Meta or Google is selected
    const isBonusUnlocked = selectedServices.includes('meta') || selectedServices.includes('google');

    // Toggle Service Selection Array
    const toggleService = (id) => {
        if (selectedServices.includes(id)) {
            setValue('services', selectedServices.filter(s => s !== id));
        } else {
            setValue('services', [...selectedServices, id]);
        }
    };

    // Submit Handler -> Routes to WhatsApp
    const onSubmit = (data) => {
        const phoneNumber = "8801337401735";
        const text = `*New Tailored Proposal Request* 🚀\n\n` +
            `*Business Name:* ${data.businessName}\n` +
            `*Industry:* ${data.industry}\n` +
            `*Location:* ${data.location}\n` +
            `*Status:* ${data.businessType}\n` +
            `*Monthly Budget:* ${data.budget}\n\n` +
            `*Services Needed:*\n- ${data.services.join('\n- ')}\n\n` +
            `*Additional Details:* ${data.details || 'None provided'}`;

        const encodedText = encodeURIComponent(text);
        window.open(`https://wa.me/${phoneNumber}?text=${encodedText}`, '_blank');
    };

    return (
        <section className="py-24 bg-base-100 text-base-content relative overflow-hidden flex justify-center">

            {/* Background Ambience */}
            <div className="absolute top-1/4 left-1/2 w-[800px] h-[800px] bg-blue-900/10 rounded-full blur-[150px] pointer-events-none -translate-x-1/2 z-0"></div>

            <div className="max-w-4xl w-full px-6 relative z-10 flex flex-col items-center">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                    className="text-center mb-12 space-y-4"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-warning/40 bg-warning/10 text-warning text-xs font-bold uppercase tracking-wider">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                        Tell Us About Your Business
                    </div>

                    <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
                        Share Your Goals — <span className="text-info">We'll Tailor<br className="hidden md:block" /> the Price</span>
                    </h2>

                    <p className="text-base-content/60 text-sm md:text-base max-w-2xl mx-auto">
                        No fixed bundles. Pick the services you actually need, share a few details, and discuss a fair price with Emon directly — or chat with our AI agent for an instant proposal.
                    </p>
                </motion.div>

                {/* The Form Container with Glowing Border */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, delay: 0.2 }}
                    className="w-full relative rounded-[2rem] p-[2px] bg-gradient-to-br from-info/40 via-base-300 to-success/20 shadow-2xl shadow-info/5"
                >
                    <div className="w-full bg-base-200 rounded-[2rem] p-6 md:p-10 flex flex-col gap-10 overflow-hidden">

                        {/* STEP 1: Services Selection */}
                        <div>
                            <div className="flex items-start gap-4 mb-6">
                                <div className="w-8 h-8 rounded-lg bg-info text-white flex items-center justify-center font-bold shrink-0 shadow-md">1</div>
                                <div>
                                    <h3 className="text-xl font-bold">Which services do you need?</h3>
                                    <p className="text-sm text-base-content/60 mt-1">Pick Meta Ads or Google Ads to instantly unlock $249 in free bonuses. 🎁</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pl-0 md:pl-12">
                                {servicesList.map((service) => {
                                    const isSelected = selectedServices.includes(service.id);
                                    return (
                                        <button
                                            key={service.id}
                                            type="button"
                                            onClick={() => toggleService(service.id)}
                                            className={`flex items-center gap-3 p-4 rounded-xl border text-sm font-semibold transition-all duration-300 text-left ${isSelected
                                                ? 'border-info bg-info/10 text-info shadow-[0_0_15px_rgba(59,130,246,0.15)]'
                                                : 'border-base-300 bg-base-100 hover:border-info/50 text-base-content'
                                                }`}
                                        >
                                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${isSelected ? 'bg-info text-white' : 'bg-base-300 text-base-content/70'}`}>
                                                {service.icon}
                                            </div>
                                            {service.label}
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Dynamic Bonus Section */}
                            <div className="pl-0 md:pl-12 mt-6">
                                <div className={`relative rounded-2xl border transition-all duration-500 overflow-hidden ${isBonusUnlocked ? 'border-success bg-success/5 shadow-[0_0_20px_rgba(16,185,129,0.1)]' : 'border-base-300 bg-base-100 opacity-60 grayscale'
                                    }`}>

                                    {/* Top Label */}
                                    <div className={`absolute -top-3 left-6 px-3 py-1 text-[10px] font-bold uppercase rounded-full border flex items-center gap-1.5 ${isBonusUnlocked ? 'bg-success text-white border-success' : 'bg-base-300 text-base-content/70 border-base-300'
                                        }`}>
                                        {isBonusUnlocked ? '🔓 Bonus Unlocked' : '🔒 Select Meta or Google to Unlock'}
                                    </div>

                                    <div className="p-6 pt-8">
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${isBonusUnlocked ? 'bg-success/20 text-success' : 'bg-base-300 text-base-content'}`}>
                                                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-lg flex items-center gap-2">
                                                    2 Bonus Services <span className="bg-success text-white text-[10px] px-2 py-0.5 rounded-full">+ $249 Value</span>
                                                </h4>
                                                <p className="text-xs text-base-content/60">Pick Meta Ads or Google Ads above to unlock $249 in free services.</p>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                            <div className={`flex items-center gap-3 p-3 rounded-lg border ${isBonusUnlocked ? 'border-success/30 bg-success/10' : 'border-base-300 bg-base-200'}`}>
                                                <svg xmlns="http://www.w3.org/2000/svg" className={`w-5 h-5 ${isBonusUnlocked ? 'text-success' : 'text-base-content/50'}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                                                <div>
                                                    <span className="text-sm font-bold block">Content Suggestion</span>
                                                    <span className="text-[10px] text-base-content/50 line-through mr-1">$149</span><span className="text-[10px] font-bold text-success">FREE</span>
                                                </div>
                                            </div>
                                            <div className={`flex items-center gap-3 p-3 rounded-lg border ${isBonusUnlocked ? 'border-success/30 bg-success/10' : 'border-base-300 bg-base-200'}`}>
                                                <svg xmlns="http://www.w3.org/2000/svg" className={`w-5 h-5 ${isBonusUnlocked ? 'text-success' : 'text-base-content/50'}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                                                <div>
                                                    <span className="text-sm font-bold block">Overall Business Audit</span>
                                                    <span className="text-[10px] text-base-content/50 line-through mr-1">$100</span><span className="text-[10px] font-bold text-success">FREE</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* STEP 2: Business Info */}
                        <div className="border-t border-base-300 pt-8">
                            <div className="flex items-start gap-4 mb-6">
                                <div className="w-8 h-8 rounded-lg bg-success text-white flex items-center justify-center font-bold shrink-0 shadow-md">2</div>
                                <div>
                                    <h3 className="text-xl font-bold">Tell us about your business</h3>
                                    <p className="text-sm text-base-content/60 mt-1">A few quick details so we can prepare a tailored proposal</p>
                                </div>
                            </div>

                            <div className="pl-0 md:pl-12 grid grid-cols-1 md:grid-cols-2 gap-5">
                                <div className="form-control w-full">
                                    <label className="label pt-0 pb-1.5">
                                        <span className="label-text text-xs font-bold text-base-content/80 flex items-center gap-1.5"><span className="text-info">🏢</span> Business Name <span className="text-error">*</span></span>
                                    </label>
                                    <input type="text" placeholder="e.g. Bloom Boutique" {...register("businessName", { required: true })} className="input input-bordered w-full bg-base-100 focus:border-info text-sm" />
                                </div>
                                <div className="form-control w-full">
                                    <label className="label pt-0 pb-1.5">
                                        <span className="label-text text-xs font-bold text-base-content/80 flex items-center gap-1.5"><span className="text-info">🏬</span> Business / Industry <span className="text-error">*</span></span>
                                    </label>
                                    <input type="text" placeholder="e.g. Fashion, Restaurant, SaaS..." {...register("industry", { required: true })} className="input input-bordered w-full bg-base-100 focus:border-info text-sm" />
                                </div>
                                <div className="form-control w-full md:col-span-2">
                                    <label className="label pt-0 pb-1.5">
                                        <span className="label-text text-xs font-bold text-base-content/80 flex items-center gap-1.5"><span className="text-info">📍</span> Business Location <span className="text-error">*</span></span>
                                    </label>
                                    <input type="text" placeholder="City, Country (e.g. Dhaka, Bangladesh)" {...register("location", { required: true })} className="input input-bordered w-full bg-base-100 focus:border-info text-sm" />
                                </div>

                                <div className="md:col-span-2 pt-2">
                                    <label className="label pt-0 pb-2">
                                        <span className="label-text text-xs font-bold text-base-content/80 flex items-center gap-1.5"><span className="text-info">🚀</span> Is this a new or established business?</span>
                                    </label>
                                    <div className="grid grid-cols-2 gap-3">
                                        <button
                                            type="button"
                                            onClick={() => setValue('businessType', 'New Business')}
                                            className={`p-4 rounded-xl border text-left transition-all ${selectedBusinessType === 'New Business' ? 'border-info bg-info/10 shadow-sm' : 'border-base-300 bg-base-100 hover:border-info/50'}`}
                                        >
                                            <h5 className="font-bold text-sm">New Business</h5>
                                            <p className="text-xs text-base-content/50 mt-1">Just launching / &lt;1 yr</p>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setValue('businessType', 'Established')}
                                            className={`p-4 rounded-xl border text-left transition-all ${selectedBusinessType === 'Established' ? 'border-info bg-info/10 shadow-sm' : 'border-base-300 bg-base-100 hover:border-info/50'}`}
                                        >
                                            <h5 className="font-bold text-sm">Established</h5>
                                            <p className="text-xs text-base-content/50 mt-1">Already running</p>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* STEP 3: Budget & Additional Info */}
                        <div className="border-t border-base-300 pt-8">
                            <div className="flex items-start gap-4 mb-6">
                                <div className="w-8 h-8 rounded-lg bg-warning text-warning-content flex items-center justify-center font-bold shrink-0 shadow-md">3</div>
                                <div>
                                    <h3 className="text-xl font-bold flex items-center gap-2"><span className="text-warning">💰</span> Your monthly marketing budget</h3>
                                    <p className="text-sm text-base-content/60 mt-1">Pick a preset or choose "Others" to set your own</p>
                                </div>
                            </div>

                            <div className="pl-0 md:pl-12 flex flex-col gap-6">

                                {/* Budget Selection row */}
                                <div className="flex flex-wrap gap-2">
                                    {budgetOptions.map(option => (
                                        <button
                                            key={option}
                                            type="button"
                                            onClick={() => setValue('budget', option)}
                                            className={`px-5 py-2.5 rounded-lg border text-sm font-semibold transition-colors ${selectedBudget === option
                                                ? 'bg-blue-600 border-blue-600 text-white'
                                                : 'bg-base-100 border-base-300 text-base-content hover:border-base-content/50'
                                                }`}
                                        >
                                            {option}
                                        </button>
                                    ))}
                                </div>

                                {/* Additional details */}
                                <div className="form-control w-full">
                                    <label className="label pt-0 pb-1.5">
                                        <span className="label-text text-xs font-bold text-base-content/80 flex items-center gap-1.5"><span className="text-warning">✍️</span> Anything else? <span className="text-base-content/40 font-normal">(optional)</span></span>
                                    </label>
                                    <textarea
                                        placeholder="Goals, target audience, current challenges..."
                                        {...register("details")}
                                        className="textarea textarea-bordered w-full h-24 bg-base-100 focus:border-info resize-none text-sm"
                                    ></textarea>
                                </div>
                            </div>
                        </div>

                        {/* Footer Badges & Submit */}
                        <div className="pl-0 md:pl-12 pt-6 border-t border-base-300">

                            <div className="flex flex-wrap items-center justify-between gap-4 mb-6 text-[11px] font-bold text-base-content/70 px-2">
                                <span className="flex items-center gap-1.5"><svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-success" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg> 100% Flexible</span>
                                <span className="flex items-center gap-1.5"><svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-info" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg> Instant Reply</span>
                                <span className="flex items-center gap-1.5"><svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-warning" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg> No Obligation</span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <button
                                    onClick={handleSubmit(onSubmit)}
                                    className="btn border-none bg-gradient-to-r from-blue-600 to-teal-500 text-white rounded-xl shadow-lg shadow-blue-500/20 capitalize font-bold text-base hover:scale-[1.02] transition-transform"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                                    Fill business info
                                </button>
                                <button
                                    onClick={() => alert("AI Agent Feature coming soon!")}
                                    className="btn btn-outline border-base-300 bg-base-100 text-base-content hover:bg-base-200 hover:border-info rounded-xl capitalize font-bold text-base"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="14" x2="23" y2="14"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="14" x2="4" y2="14"></line></svg>
                                    Discuss with AI Agent
                                </button>
                            </div>

                            <p className="text-[10px] text-center text-base-content/40 mt-4">
                                Send to WhatsApp for a personal reply, or chat with our AI agent for an instant proposal — your choice.
                            </p>
                        </div>

                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default ProposalFormSection;