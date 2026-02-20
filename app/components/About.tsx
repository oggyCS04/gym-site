
"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const highlights = [
    "Certified Trainers",
    "Flexible Memberships",
    "Personalized Workouts",
    "Modern Equipment",
];

export default function About() {
    return (
        <section
            className="bg-dark py-[120px] px-6 md:px-[60px] flex flex-col lg:flex-row gap-12 lg:gap-[100px] overflow-hidden"
            id="about"
        >
            {/* Left Content */}
            <motion.div
                initial={{ opacity: 0, x: -60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as const }}
                className="w-full lg:w-[50%] relative pl-6 md:pl-[30px]"
            >
                {/* Vertical Red Accent Line */}
                {/* <div className="hidden md:block absolute top-[10px] left-0 w-[4px] h-[70%] bg-red rounded-full" /> */}

                <div className="section-pill mb-4 w-auto">
                    Who We Are
                </div>

                <h2 className="font-bebas text-[clamp(40px,7vw,70px)] tracking-[2px] leading-[0.9] text-white uppercase mb-6">
                    Move Better. <br />
                    <span className="text-red">Get Stronger.</span>
                </h2>

                <p className="text-[16px] leading-[1.7] text-white/70 mb-5 max-w-[540px]">
                    We believe fitness should feel clear, motivating, and achievable. Every session is designed to help you move better, build real strength, and follow a routine that actually works for your body. No confusion. No guesswork. Just focused, meaningful training.
                </p>

                <p className="text-[16px] leading-[1.7] text-white/70 mb-8 max-w-[540px]">
                    We pair expert coaching with practical guidance so you always know what to do next — whether you&apos;re lifting, stretching, or working on your endurance. Our programs evolve with you, ensuring steady progress without overwhelming your schedule.
                </p>

                {/* Highlight Pills */}
                <div className="flex flex-wrap gap-3">
                    {highlights.map((item, i) => (
                        <motion.div
                            key={item}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 + i * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
                            className="bg-dark-2 pl-4 pr-5 py-2 rounded border border-white/5 border-l-[3px] border-l-red text-[13px] font-bold tracking-[1px] uppercase text-white/90"
                        >
                            {item}
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            {/* Right Images — 2x2 Grid */}
            <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] as const }}
                className="w-full lg:w-[50%] flex justify-center lg:justify-end"
            >
                <div className="grid grid-cols-2 gap-4 md:gap-8 max-w-[500px]">
                    {/* Image 1 — Rotated Positive */}
                    <div className="relative aspect-[4/5] w-full rotate-2 shadow-2xl overflow-hidden rounded-lg">
                        <Image
                            src="https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?w=600&q=80"
                            alt="Fitness Training"
                            fill
                            className="object-cover transition-transform duration-500 hover:scale-105"
                            sizes="(max-width: 768px) 50vw, 25vw"
                        />
                    </div>

                    {/* Image 2 — Rotated Negative, Red border */}
                    <div className="relative aspect-[4/5] w-full -rotate-2 mt-12 shadow-2xl border-2 border-red rounded-lg overflow-hidden">
                        <Image
                            src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80"
                            alt="Coaching Session"
                            fill
                            className="object-cover transition-transform duration-500 hover:scale-105"
                            sizes="(max-width: 768px) 50vw, 25vw"
                        />
                    </div>

                    {/* Image 3 — Rotated Negative */}
                    <div className="relative aspect-[4/5] w-full -rotate-2 -mt-12 shadow-2xl overflow-hidden rounded-lg">
                        <Image
                            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&q=80"
                            alt="Gym Equipment"
                            fill
                            className="object-cover transition-transform duration-500 hover:scale-105"
                            sizes="(max-width: 768px) 50vw, 25vw"
                        />
                    </div>

                    {/* Image 4 — Rotated Positive */}
                    <div className="relative aspect-[4/5] w-full rotate-2 shadow-2xl overflow-hidden rounded-lg">
                        <Image
                            src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&q=80"
                            alt="Stretching Zone"
                            fill
                            className="object-cover transition-transform duration-500 hover:scale-105"
                            sizes="(max-width: 768px) 50vw, 25vw"
                        />
                    </div>
                </div>
            </motion.div>
        </section>
    );
}

