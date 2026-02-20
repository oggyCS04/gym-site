"use client";

import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section className="relative min-h-screen mt-20 flex items-center bg-black overflow-hidden" id="home">
            {/* Background image with zoom animation */}
            <div
                className="absolute inset-0 animate-hero-zoom"
                style={{
                    backgroundImage:
                        "url('/gym_hero_rgb.webp')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    filter: "brightness(0.8) saturate(0.6)",
                }}
            />

            {/* Gradient overlay */}
            <div
                className="absolute inset-0 z-[1]"
                style={{
                    background:
                        "linear-gradient(105deg, rgba(0,0,0,0.75) 40%, transparent 100%)",
                }}
            />

            {/* Hero content */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="relative z-[2] px-6 md:px-[60px] max-w-[700px]"
            >
                <div className="hero-eyebrow font-barlow-condensed text-[14px] font-bold tracking-[4px] uppercase text-red mb-4 flex items-center gap-3">
                    Transform Your Body
                </div>

                <h1 className="font-bebas text-[clamp(72px,10vw,130px)] leading-[0.9] tracking-[4px] text-white uppercase mb-2">
                    BE YOUR <span className="text-red">BEST</span>
                </h1>

                <p className="text-[17px] text-white/65 my-5 mb-9 font-normal leading-[1.6] max-w-[450px]">
                    Unleash your potential in Nepal&apos;s most advanced fitness facility.
                    Expert trainers, cutting-edge equipment, unstoppable community.
                </p>

                <a
                    href="#membership"
                    onClick={(e) => {
                        e.preventDefault();
                        document.getElementById("membership")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="btn-hero-fill btn-clip-md inline-block bg-transparent text-white px-[42px] py-[15px] border-2 border-red font-barlow-condensed text-[15px] font-bold tracking-[3px] uppercase no-underline cursor-pointer relative overflow-hidden transition-colors duration-300"
                >
                    <span className="relative z-[1]">JOIN TODAY</span>
                </a>
            </motion.div>

            {/* Stats */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
                className="absolute bottom-[60px] right-6 md:right-[60px] z-[2] flex gap-5 md:gap-10"
            >
                {[
                    { num: "5K+", label: "Members" },
                    { num: "15+", label: "Trainers" },
                    { num: "8", label: "Years" },
                ].map((stat) => (
                    <div key={stat.label} className="text-center">
                        <div className="font-bebas text-[48px] text-red leading-none">
                            {stat.num}
                        </div>
                        <div className="text-[12px] tracking-[2px] uppercase text-white/55 font-semibold">
                            {stat.label}
                        </div>
                    </div>
                ))}
            </motion.div>
        </section>
    );
}
