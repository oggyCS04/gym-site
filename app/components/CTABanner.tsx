"use client";

import { motion } from "framer-motion";

export default function CTABanner() {
    return (
        <section className="cta-watermark bg-red py-[80px] px-6 md:px-[60px] text-center relative overflow-hidden">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7 }}
            >
                <h2 className="font-bebas text-[clamp(40px,6vw,72px)] tracking-[4px] text-white relative z-[1]">
                    READY TO TRANSFORM?
                </h2>
                <p className="text-[17px] text-white/80 mt-4 mb-9 relative z-[1]">
                    Start your journey today. First month 20% off for new members.
                </p>
                <a
                    href="#membership"
                    onClick={(e) => {
                        e.preventDefault();
                        document.getElementById("membership")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="btn-clip-lg inline-block bg-white text-red px-[52px] py-[16px] font-barlow-condensed text-[16px] font-bold tracking-[3px] uppercase no-underline cursor-pointer relative z-[1] transition-all duration-250 hover:bg-black hover:text-white"
                >
                    Claim Your Offer
                </a>
            </motion.div>
        </section>
    );
}
