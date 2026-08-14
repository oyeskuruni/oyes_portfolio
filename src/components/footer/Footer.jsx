import React from 'react';
import { Link } from 'react-router'; // Adjust based on your routing setup

const Footer = () => {
    return (
        <footer className="bg-base-200 text-base-content border-t border-base-300 pt-16 pb-8 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-6">

                {/* TOP SECTION: 3 Columns */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

                    {/* Column 1: Brand & Bio (Spans 2 columns on large screens for better spacing) */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="flex items-center gap-3">
                            {/* Logo Placeholder (Matching the EC image) */}
                            <div className="w-12 h-12 bg-base-100 rounded-lg flex items-center justify-center font-black text-xl border border-base-300 shadow-sm">
                                <span className="text-base-content">O</span>
                                <span className="text-info">K</span>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold tracking-tight">Oyes Kuruni</h3>
                                <p className="text-sm text-base-content/60">Digital Marketer</p>
                            </div>
                        </div>

                        <p className="text-base-content/70 text-sm leading-relaxed max-w-md">
                            Oyes Kuruni is a passionate digital marketer dedicated to helping businesses grow online. With expertise in social media marketing, SEO, and content strategy, Oyes Kuruni delivers results that drive engagement and conversions.
                        </p>

                        {/* Social Icons */}
                        {/* <div className="flex flex-wrap gap-3">
                            {socialIcons.map((social, idx) => (
                                <a
                                    key={idx}
                                    href={social.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="w-9 h-9 rounded-md bg-base-300/50 hover:bg-info hover:text-white flex items-center justify-center transition-colors border border-base-300"
                                >
                                    {social.icon}
                                </a>
                            ))}
                        </div> */}
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h4 className="font-bold text-lg mb-6">Quick Links</h4>
                        <ul className="space-y-3 text-sm text-base-content/70">
                            {quickLinks.map((link, idx) => (
                                <li key={idx}>
                                    <Link to={link.path} className="hover:text-info transition-colors">
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                            <li>
                                <Link to="/join-team" className="text-info hover:text-info/80 font-medium flex items-center gap-2 transition-colors mt-2">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><line x1="19" y1="8" x2="19" y2="14"></line><line x1="22" y1="11" x2="16" y2="11"></line></svg>
                                    Join Team Creative
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Column 3: Contact Info */}
                    <div>
                        <h4 className="font-bold text-lg mb-6">Contact Info</h4>
                        <ul className="space-y-4 text-sm text-base-content/70">
                            <li>
                                <a href="tel:+8801337401735" className="flex items-center gap-3 hover:text-info transition-colors">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-info" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                    +880 1749 393608
                                </a>
                            </li>
                            <li>
                                <a href="mailto:mdoyeskuruni72@gmail.com" className="flex items-center gap-3 hover:text-info transition-colors truncate">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-transparent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        {/* Placeholder to align text properly since the email in image doesn't have an icon next to it, just alignment */}
                                    </svg>
                                    mdoyeskuruni72@gmail.com
                                </a>
                            </li>
                            <li>
                                <div className="flex items-start gap-3 mt-1">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-info shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    <span>Bangladesh</span>
                                </div>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* MIDDLE SECTION: Payment Methods */}
                {/* <div className="border-t border-base-300 py-8 flex flex-col items-center space-y-4">
                    <p className="text-sm font-medium text-base-content/60">Accepted Payment Methods</p>
                    <div className="flex flex-wrap justify-center gap-3">
                        {paymentMethods.map((method, idx) => (
                            <div key={idx} className="flex items-center gap-2 px-3 py-1.5 bg-base-100 border border-base-300 rounded-md text-xs font-semibold shadow-sm hover:border-info/30 transition-colors">
                                <span className={`w-4 h-4 rounded-sm flex items-center justify-center text-[10px] text-white ${method.color}`}>
                                    {method.icon}
                                </span>
                                {method.name}
                            </div>
                        ))}
                    </div>
                </div> */}

                {/* BOTTOM SECTION: Legal & Copyright */}
                <div className="border-t border-base-300 pt-8 pb-4 flex flex-col items-center space-y-4 text-xs text-base-content/50">

                    <div className="flex flex-wrap justify-center items-center gap-4">
                        <Link to="/privacy-policy" className="hover:text-info transition-colors">Privacy Policy</Link>
                        <span className="w-1 h-1 rounded-full bg-base-300"></span>
                        <Link to="/terms" className="hover:text-info transition-colors">Terms & Conditions</Link>
                        <span className="w-1 h-1 rounded-full bg-base-300"></span>
                        <Link to="/ai-assistant" className="hover:text-info transition-colors">Connect an AI Assistant</Link>
                    </div>

                    <p>
                        By using this website, you agree to our <Link to="/privacy-policy" className="text-info hover:underline">Privacy Policy</Link> & <Link to="/terms" className="text-info hover:underline">Terms & Conditions</Link>.
                    </p>

                    <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 mt-2 border-t border-base-300/50 text-center md:text-left">
                        <p>© 2026 Oyes Kuruni. All rights reserved.</p>
                        <p className="md:text-center">Developed by <span className="text-info font-medium">Oyes Kuruni</span></p>
                        <p className="md:text-right">Powered by <span className="text-info font-medium">OK</span> Marketing Solutions</p>
                    </div>

                </div>

            </div>
        </footer>
    );
};

export default Footer;

// --- DATA ARRAYS ---

const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Skills", path: "/skills" },
];

// const paymentMethods = [
//     { name: 'Payoneer', color: 'bg-orange-500', icon: 'P' },
//     { name: 'Wise', color: 'bg-lime-500', icon: 'W' },
//     { name: 'TapTap Send', color: 'bg-green-600', icon: 'T' },
//     { name: 'bKash', color: 'bg-pink-500', icon: 'b' },
//     { name: 'UCB Bank', color: 'bg-red-600', icon: 'U' },
//     { name: 'Nsave', color: 'bg-red-500', icon: 'N' },
//     { name: 'NCC Bank', color: 'bg-blue-600', icon: 'N' },
//     { name: 'Bank Transfer', color: 'bg-gray-600', icon: '🏦' },
// ];

// const socialIcons = [
//     { url: "#", icon: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" /></svg> }, // FB
//     { url: "#", icon: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg> }, // IG
//     { url: "#", icon: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z" /></svg> }, // LinkedIn
//     { url: "#", icon: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.01.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93v7.2a7.16 7.16 0 01-7.04 7.16 7.14 7.14 0 01-7.15-6.84 7.16 7.16 0 016.34-7.4v4.11a3.1 3.1 0 00-2.22 2.82 3.13 3.13 0 003.22 3.2 3.12 3.12 0 003.1-3.23V.02h-.33z" /></svg> }, // TikTok
//     { url: "#", icon: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg> }, // YT
//     { url: "#", icon: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg> }, // X (Twitter)
//     { url: "#", icon: <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.951-7.252 4.17 0 7.41 2.967 7.41 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.367 18.624 0 12.017 0z" /></svg> }, // Pinterest
// ];