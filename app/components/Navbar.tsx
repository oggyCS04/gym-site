"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Membership", href: "#membership" },
    { label: "Contact Us", href: "#contact" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("home");

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 60);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Active section tracking
    useEffect(() => {
        const sectionIds = ["home", "about", "services", "membership", "contact"];
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            { threshold: 0.3, rootMargin: "-80px 0px 0px 0px" }
        );

        sectionIds.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    const handleNavClick = useCallback(
        (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
            e.preventDefault();
            const id = href.replace("#", "");
            const el = document.getElementById(id);
            if (el) {
                el.scrollIntoView({ behavior: "smooth" });
            }
            setMobileOpen(false);
        },
        []
    );

    return (
        <nav
            className="fixed top-0 left-0 right-0 z-[1000] flex items-center justify-between px-6 md:px-[60px] py-[14px] border-b border-white/5 transition-colors duration-300"
            style={{
                background: scrolled ? "rgba(0,0,0,0.97)" : "rgba(0,0,0,0.85)",
                backdropFilter: "blur(10px)",
            }}
        >
            {/* Logo */}
            <div className="flex items-center gap-[10px]">
                <div className="w-[52px] h-[52px] bg-red rounded-[6px] flex items-center justify-center font-bebas text-[22px] font-black tracking-[1px] text-white leading-none">
                    RR
                </div>
                <div className="font-bebas text-[20px] tracking-[2px] leading-[1.1] text-white">
                    Radhe Radhe
                    <span className="text-red block">Fitness</span>
                </div>
            </div>

            {/* Desktop nav links */}
            <ul className="hidden lg:flex items-center gap-9 list-none">
                {navLinks.map((link) => (
                    <li key={link.href}>
                        <a
                            href={link.href}
                            onClick={(e) => handleNavClick(e, link.href)}
                            className={`nav-link-underline relative text-light text-[15px] font-semibold tracking-[1px] uppercase no-underline transition-colors duration-200 hover:text-red ${activeSection === link.href.replace("#", "") ? "text-red active" : ""
                                }`}
                        >
                            {link.label}
                        </a>
                    </li>
                ))}
            </ul>

            {/* Desktop CTA */}
            <a
                href="#membership"
                onClick={(e) => handleNavClick(e, "#membership")}
                className="hidden lg:inline-block bg-red text-white px-[26px] py-[10px] font-barlow-condensed text-[15px] font-bold tracking-[2px] uppercase cursor-pointer no-underline transition-all duration-200 hover:bg-red-dark hover:-translate-y-[1px] btn-clip-sm"
            >
                JOIN NOW
            </a>

            {/* Mobile hamburger */}
            <button
                className="lg:hidden text-white bg-transparent border-none cursor-pointer p-2"
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle mobile menu"
            >
                {mobileOpen ? <X size={28} /> : <Menu size={28} />}
            </button>

            {/* Mobile menu overlay */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="absolute top-full left-0 right-0 bg-black/97 border-t border-white/5 lg:hidden"
                        style={{ background: "rgba(0,0,0,0.97)" }}
                    >
                        <ul className="flex flex-col list-none p-6 gap-1">
                            {navLinks.map((link, i) => (
                                <motion.li
                                    key={link.href}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                >
                                    <a
                                        href={link.href}
                                        onClick={(e) => handleNavClick(e, link.href)}
                                        className={`block py-3 text-[16px] font-semibold tracking-[1px] uppercase no-underline transition-colors duration-200 hover:text-red ${activeSection === link.href.replace("#", "")
                                                ? "text-red"
                                                : "text-light"
                                            }`}
                                    >
                                        {link.label}
                                    </a>
                                </motion.li>
                            ))}
                            <li className="mt-4">
                                <a
                                    href="#membership"
                                    onClick={(e) => handleNavClick(e, "#membership")}
                                    className="block text-center bg-red text-white px-[26px] py-[12px] font-barlow-condensed text-[15px] font-bold tracking-[2px] uppercase no-underline btn-clip-sm"
                                >
                                    JOIN NOW
                                </a>
                            </li>
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
