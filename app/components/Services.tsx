"use client";

import { motion } from "framer-motion";

const services = [
    {
        icon: "🏋️",
        number: "01",
        title: "Strength Training",
        desc: "Build raw power and muscle with our Olympic-grade free weights, power racks, and structured strength programs guided by certified coaches.",
    },
    {
        icon: "🔥",
        number: "02",
        title: "Cardio & HIIT",
        desc: "Torch calories fast with our high-intensity interval training classes and a full suite of modern cardio machines including treadmills and rowing machines.",
    },
    {
        icon: "🥊",
        number: "03",
        title: "Boxing & MMA",
        desc: "Step into the ring with our dedicated boxing studio, heavy bags, and professional MMA trainers who'll sharpen your technique and mental toughness.",
    },
    {
        icon: "🧘",
        number: "04",
        title: "Yoga & Mobility",
        desc: "Recover smarter and move better. Our daily yoga and mobility sessions are essential for longevity, flexibility, and stress relief.",
    },
    {
        icon: "🥗",
        number: "05",
        title: "Nutrition Coaching",
        desc: "Fuel your results with personalised meal plans and one-on-one sessions with certified sports nutritionists. Your diet is your foundation.",
    },
    {
        icon: "👤",
        number: "06",
        title: "Personal Training",
        desc: "Get laser-focused results with dedicated 1-on-1 personal training sessions. Custom programs tailored to your body, goals, and schedule.",
    },
];

export default function Services() {
    return (
        <section className="bg-black py-[100px] px-6 md:px-[60px]" id="services">
            <div className="section-label font-barlow-condensed text-[13px] font-bold tracking-[4px] uppercase text-red mb-3 flex items-center gap-3">
                What We Offer
            </div>
            <h2 className="font-bebas text-[clamp(40px,6vw,70px)] tracking-[3px] leading-none text-white uppercase">
                Our <span className="text-red">Services</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[2px] mt-[60px]">
                {services.map((service, i) => (
                    <motion.div
                        key={service.number}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.6, delay: i * 0.1 }}
                        className="service-card bg-dark-2 p-[48px_36px] relative overflow-hidden cursor-pointer transition-colors duration-300 hover:bg-dark-3"
                    >
                        <span className="text-[42px] mb-5 block">{service.icon}</span>
                        <div className="absolute top-5 right-6 font-bebas text-[60px] text-white/[0.04] leading-none pointer-events-none">
                            {service.number}
                        </div>
                        <h3 className="font-bebas text-[26px] tracking-[2px] mb-3">
                            {service.title}
                        </h3>
                        <p className="text-[15px] text-white/55 leading-[1.7]">
                            {service.desc}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
