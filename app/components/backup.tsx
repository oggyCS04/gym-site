//about.tsx old

"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
    return (
        <section
            className="bg-dark-2 py-[100px] px-6 md:px-[60px] flex flex-col md:flex-row items-center gap-10 md:gap-[70px]"
            id="about"
        >
            {/* Image */}
            <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7 }}
                className="about-img-wrapper flex-shrink-0 w-full md:w-[380px] h-[280px] md:h-[420px] bg-dark-3 relative overflow-hidden"
            >
                <Image
                    src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80"
                    alt="Campus Chief of Radhe Radhe Fitness"
                    fill
                    className="object-cover"
                    style={{ filter: "grayscale(20%)" }}
                    sizes="(max-width: 768px) 100vw, 380px"
                />
            </motion.div>

            {/* Text */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="flex-1"
            >
                <div className="section-label font-barlow-condensed text-[13px] font-bold tracking-[4px] uppercase text-red mb-3 flex items-center gap-3">
                    Our Leader
                </div>
                <h2 className="font-bebas text-[clamp(40px,6vw,70px)] tracking-[3px] leading-none text-white uppercase">
                    Message From <span className="text-red">Campus Chief</span>
                </h2>

                <p className="text-[16px] leading-[1.8] text-white/65 mt-5">
                    Welcome to Radhe Radhe Fitness — a place where dedication meets
                    excellence. We built this gym with a single mission: to empower every
                    individual who walks through our doors to become the best version of
                    themselves.
                </p>
                <p className="text-[16px] leading-[1.8] text-white/65 mt-[14px]">
                    Our campus is more than iron and mirrors — it&apos;s a vibrant community
                    built on discipline, passion, and mutual growth. With state-of-the-art
                    equipment, world-class trainers, and a nurturing environment that
                    fosters both physical and mental strength, we ensure every member
                    achieves results that last a lifetime.
                </p>
                <p className="text-[16px] leading-[1.8] text-white/65 mt-[14px]">
                    Whether you&apos;re a beginner taking your first step or an athlete
                    pushing past limits, Radhe Radhe Fitness is your arena. Your journey
                    starts here.
                </p>
                <div className="mt-[30px] font-bebas text-[22px] tracking-[2px] text-red">
                    — Rajesh Kumar, Campus Chief
                </div>
            </motion.div>
        </section>
    );
}