import React from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router';

const ContactSection = () => {
    // Initialize React Hook Form
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset
    } = useForm();

    // Handle WhatsApp Submit
    const onSubmit = (data) => {
        const phoneNumber = "8801337401735"; // Your WhatsApp number without '+'
        const text = `Hi Ali, I'm ${data.name}. \n\nMy Email: ${data.email} \n\nMessage: ${data.message}`;
        const encodedText = encodeURIComponent(text);

        // Open WhatsApp in a new tab
        window.open(`https://wa.me/${phoneNumber}?text=${encodedText}`, '_blank');

        // Optional: Reset form fields after successful submission
        // reset();
    };

    return (
        <section className="py-24 bg-base-100 text-base-content transition-colors duration-300 w-full relative overflow-hidden">

            {/* Optional Subtly Glowing Background elements */}
            <div className="absolute top-1/2 left-0 w-96 h-96 bg-info/5 rounded-full blur-[100px] pointer-events-none -translate-y-1/2 -translate-x-1/2"></div>

            <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">

                {/* Left Column: Text & Contact Info */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="flex flex-col space-y-8"
                >
                    {/* Headings */}
                    <div className="space-y-4 flex flex-col items-center text-center lg:items-start lg:text-left">
                        <div className="inline-flex items-center px-3 py-1 rounded-full border border-info/30 bg-info/10 text-info text-xs font-bold uppercase tracking-wider">
                            Get In Touch
                        </div>

                        <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
                            Ready to <br className="hidden md:block" />
                            <span className="text-info">Grow Your<br />Business?</span>
                        </h2>

                        <p className="text-base-content/60 text-lg max-w-md mx-auto lg:mx-0">
                            Let's discuss how I can help you achieve your marketing goals. Fill out the form and I'll get back to you within 24 hours.
                        </p>
                    </div>

                    {/* Contact Method Cards */}
                    <div className="flex flex-col gap-4">

                        {/* WhatsApp Card */}
                        <Link to="https://wa.me/8801337401735" target="_blank" rel="noreferrer" className="flex items-center gap-4 p-4 rounded-xl bg-base-200 border border-base-300 hover:border-success/50 hover:shadow-md transition-all group cursor-pointer">
                            <div className="w-12 h-12 rounded-lg bg-success/10 text-success flex items-center justify-center group-hover:scale-110 transition-transform">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                </svg>
                            </div>
                            <a
                                href="https://wa.me/88011749392608"
                                target="_blank"
                                rel="noopener noreferrer"

                            >
                                <h4 className="font-bold text-sm">WhatsApp</h4>
                                <p className="text-base-content/60 text-xs">+880 1749 393608</p>
                            </a>
                        </Link>

                        {/* Email Card */}
                        <Link to="mailto:contact.emonmarketing@gmail.com" className="flex items-center gap-4 p-4 rounded-xl bg-base-200 border border-base-300 hover:border-info/50 hover:shadow-md transition-all group cursor-pointer">
                            <div className="w-12 h-12 rounded-lg bg-info/10 text-info flex items-center justify-center group-hover:scale-110 transition-transform">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <div>
                                <h4 className="font-bold text-sm">Email</h4>
                                <p className="text-base-content/60 text-xs">mdoyeskuruni72@gmail.com</p>
                            </div>
                        </Link>

                        {/* Phone Card */}
                        <Link to="tel:+8801337401735" className="flex items-center gap-4 p-4 rounded-xl bg-base-200 border border-base-300 hover:border-teal-500/50 hover:shadow-md transition-all group cursor-pointer">
                            <div className="w-12 h-12 rounded-lg bg-teal-500/10 text-teal-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                            </div>
                            <div>
                                <h4 className="font-bold text-sm">Phone</h4>
                                <p className="text-base-content/60 text-xs">+880 1749 393608</p>
                            </div>
                        </Link>

                    </div>
                </motion.div>

                {/* Right Column: Contact Form */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                >
                    <div className="bg-base-200 border border-base-300 p-8 rounded-2xl shadow-xl shadow-base-300/10">
                        <h3 className="text-xl font-bold mb-6">Send a Message</h3>

                        {/* pass handleSubmit from react-hook-form */}
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

                            {/* Name Input */}
                            <div className="form-control w-full">
                                <label className="label pt-0 pb-1.5">
                                    <span className="label-text text-xs font-bold text-base-content/80">Your Name</span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="John Doe"
                                    {...register("name", { required: "Name is required" })}
                                    className={`input input-bordered w-full bg-base-100 transition-colors text-sm ${errors.name ? "border-error focus:border-error focus:ring-1 focus:ring-error" : "border-base-300 focus:border-info focus:ring-1 focus:ring-info"
                                        }`}
                                />
                                {errors.name && <span className="text-error text-xs mt-1">{errors.name.message}</span>}
                            </div>

                            {/* Email Input */}
                            <div className="form-control w-full">
                                <label className="label pt-2 pb-1.5">
                                    <span className="label-text text-xs font-bold text-base-content/80">Email Address</span>
                                </label>
                                <input
                                    type="email"
                                    placeholder="john@example.com"
                                    {...register("email", {
                                        required: "Email is required",
                                        pattern: {
                                            value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                            message: "Invalid email address"
                                        }
                                    })}
                                    className={`input input-bordered w-full bg-base-100 transition-colors text-sm ${errors.email ? "border-error focus:border-error focus:ring-1 focus:ring-error" : "border-base-300 focus:border-info focus:ring-1 focus:ring-info"
                                        }`}
                                />
                                {errors.email && <span className="text-error text-xs mt-1">{errors.email.message}</span>}
                            </div>

                            {/* Message Input */}
                            <div className="form-control w-full">
                                <label className="label pt-2 pb-1.5">
                                    <span className="label-text text-xs font-bold text-base-content/80">Your Message</span>
                                </label>
                                <textarea
                                    placeholder="Tell me about your project..."
                                    {...register("message", { required: "Message is required" })}
                                    className={`textarea textarea-bordered w-full h-32 bg-base-100 transition-colors resize-none text-sm ${errors.message ? "border-error focus:border-error focus:ring-1 focus:ring-error" : "border-base-300 focus:border-info focus:ring-1 focus:ring-info"
                                        }`}
                                ></textarea>
                                {errors.message && <span className="text-error text-xs mt-1">{errors.message.message}</span>}
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                className="btn w-full mt-4 border-none bg-gradient-to-r from-info to-success text-white hover:opacity-90 transition-opacity font-bold"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 mr-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="22" y1="2" x2="11" y2="13"></line>
                                    <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                                </svg>
                                Send via WhatsApp
                            </button>

                        </form>
                    </div>
                </motion.div>

            </div>
        </section>
    );
};

export default ContactSection;