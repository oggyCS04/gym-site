"use client";

import {
    Facebook,
    Instagram,
    Linkedin,
    Youtube,
    MapPin,
    Phone,
    Mail,
    Clock,
} from "lucide-react";

const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Membership", href: "#membership" },
    { label: "Gallery", href: "#gallery" },
    { label: "Reviews", href: "#reviews" },
];

const serviceLinks = [
    "Strength Training",
    "Cardio & HIIT",
    "Boxing & MMA",
    "Yoga & Mobility",
    "Nutrition Coaching",
    "Personal Training",
];

const socials = [
    { icon: Facebook, label: "Facebook", href: "#" },
    { icon: Instagram, label: "Instagram", href: "#" },
    { icon: Linkedin, label: "LinkedIn", href: "#" },
    { icon: Youtube, label: "YouTube", href: "#" },
];

export default function Footer() {
    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        const id = href.replace("#", "");
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <footer className="bg-[#080808] pt-[80px] pb-[40px] px-6 md:px-[60px] border-t border-white/[0.06]" id="contact">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-[36px] lg:gap-[60px] pb-[60px] border-b border-white/[0.06]">
                {/* Brand */}
                <div>
                    <div className="flex items-center gap-[10px]">
                        <div className="w-[52px] h-[52px] bg-red rounded-[6px] flex items-center justify-center font-bebas text-[22px] font-black tracking-[1px] text-white leading-none">
                            RR
                        </div>
                        <div className="font-bebas text-[20px] tracking-[2px] leading-[1.1] text-white">
                            Radhe Radhe
                            <span className="text-red block">Fitness</span>
                        </div>
                    </div>
                    <p className="text-[14px] text-grey leading-[1.8] mt-[18px] max-w-[280px]">
                        Nepal&apos;s premier fitness destination. Built for those who refuse
                        to settle. Your best self is waiting.
                    </p>
                    <div className="flex gap-3 mt-6">
                        {socials.map((social) => (
                            <a
                                key={social.label}
                                href={social.href}
                                className="w-9 h-9 bg-dark-3 flex items-center justify-center rounded text-grey no-underline transition-all duration-200 hover:bg-red hover:text-white"
                                aria-label={social.label}
                            >
                                <social.icon size={16} />
                            </a>
                        ))}
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className="font-barlow-condensed text-[14px] font-bold tracking-[3px] uppercase text-white mb-5 pb-[10px] border-b border-red inline-block">
                        Quick Links
                    </h4>
                    <ul className="list-none flex flex-col gap-[10px]">
                        {quickLinks.map((link) => (
                            <li key={link.label}>
                                <a
                                    href={link.href}
                                    onClick={(e) => handleNavClick(e, link.href)}
                                    className="text-grey no-underline text-[14px] transition-colors duration-200 hover:text-red"
                                >
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Services */}
                <div>
                    <h4 className="font-barlow-condensed text-[14px] font-bold tracking-[3px] uppercase text-white mb-5 pb-[10px] border-b border-red inline-block">
                        Services
                    </h4>
                    <ul className="list-none flex flex-col gap-[10px]">
                        {serviceLinks.map((service) => (
                            <li key={service}>
                                <a
                                    href="#services"
                                    onClick={(e) => handleNavClick(e, "#services")}
                                    className="text-grey no-underline text-[14px] transition-colors duration-200 hover:text-red"
                                >
                                    {service}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h4 className="font-barlow-condensed text-[14px] font-bold tracking-[3px] uppercase text-white mb-5 pb-[10px] border-b border-red inline-block">
                        Contact
                    </h4>
                    <div className="flex flex-col gap-3">
                        <div className="flex items-start gap-[10px] text-grey text-[14px] leading-[1.6]">
                            <MapPin size={16} className="text-red flex-shrink-0 mt-[3px]" />
                            <span>Baneshwor, Kathmandu, Bagmati Province, Nepal</span>
                        </div>
                        <div className="flex items-start gap-[10px] text-grey text-[14px] leading-[1.6]">
                            <Phone size={16} className="text-red flex-shrink-0 mt-[3px]" />
                            <span>+977 9801-234567</span>
                        </div>
                        <div className="flex items-start gap-[10px] text-grey text-[14px] leading-[1.6]">
                            <Mail size={16} className="text-red flex-shrink-0 mt-[3px]" />
                            <span>info@radheradhefitness.com</span>
                        </div>
                        <div className="flex items-start gap-[10px] text-grey text-[14px] leading-[1.6]">
                            <Clock size={16} className="text-red flex-shrink-0 mt-[3px]" />
                            <span>
                                Mon–Sat: 5:00 AM – 10:00 PM
                                <br />
                                Sun: 7:00 AM – 8:00 PM
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom bar */}
            <div className="flex flex-col md:flex-row items-center justify-between pt-[30px] text-white/25 text-[13px] gap-2">
                <div>© 2025 Radhe Radhe Fitness. All rights reserved.</div>
            </div>
        </footer>
    );
}
