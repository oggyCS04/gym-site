"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import EnquiryModal from "./EnquiryModal";
import Toast from "./Toast";

const plans = [
    {
        name: "Basic",
        price: "1,499",
        featured: false,
        features: [
            { text: "Full Gym Access", included: true },
            { text: "Locker Room Access", included: true },
            { text: "2 Group Classes / Month", included: true },
            { text: "Cardio Zone Access", included: true },
            { text: "Personal Trainer", included: false },
            { text: "Nutrition Consultation", included: false },
            { text: "Guest Passes", included: false },
        ],
    },
    {
        name: "Pro",
        price: "2,999",
        featured: true,
        badge: "Most Popular",
        features: [
            { text: "Full Gym Access", included: true },
            { text: "Locker Room Access", included: true },
            { text: "Unlimited Group Classes", included: true },
            { text: "Cardio Zone Access", included: true },
            { text: "4 PT Sessions / Month", included: true },
            { text: "1 Nutrition Consultation", included: true },
            { text: "Guest Passes", included: false },
        ],
    },
    {
        name: "Elite",
        price: "4,999",
        featured: false,
        features: [
            { text: "Full Gym Access 24/7", included: true },
            { text: "Premium Locker Room", included: true },
            { text: "Unlimited Group Classes", included: true },
            { text: "Cardio Zone Access", included: true },
            { text: "Unlimited PT Sessions", included: true },
            { text: "Monthly Nutrition Plan", included: true },
            { text: "2 Guest Passes / Month", included: true },
        ],
    },
];

export default function Membership() {
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState("");
    const [toastVisible, setToastVisible] = useState(false);

    const handleGetStarted = useCallback((planName: string) => {
        setSelectedPlan(planName);
        setModalOpen(true);
    }, []);

    const handleSubmitSuccess = useCallback(() => {
        setToastVisible(true);
        setTimeout(() => setToastVisible(false), 3000);
    }, []);

    return (
        <>
            <section
                className="bg-dark-2 py-[100px] px-6 md:px-[60px] text-center"
                id="membership"
            >
                <div className="font-barlow-condensed text-[13px] font-bold tracking-[4px] uppercase text-red mb-3 flex items-center justify-center gap-3">
                    Choose Your Plan
                </div>
                <h2 className="font-bebas text-[clamp(40px,6vw,70px)] tracking-[3px] leading-none text-white uppercase text-center">
                    Membership <span className="text-red">Plans</span>
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-[60px] text-left">
                    {plans.map((plan, i) => (
                        <motion.div
                            key={plan.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 0.6, delay: i * 0.15 }}
                            className={`p-[44px_36px] relative border transition-all duration-300 ${plan.featured
                                    ? "bg-red border-red"
                                    : "bg-dark-3 border-white/[0.06] hover:-translate-y-2 hover:border-red"
                                }`}
                        >
                            {plan.badge && (
                                <div className="absolute -top-[13px] right-[30px] bg-white text-black font-barlow-condensed text-[11px] font-bold tracking-[2px] uppercase px-[14px] py-1">
                                    {plan.badge}
                                </div>
                            )}

                            <div
                                className={`font-bebas text-[22px] tracking-[3px] uppercase mb-[6px] ${plan.featured ? "text-white/85" : "text-white/60"
                                    }`}
                            >
                                {plan.name}
                            </div>

                            <div className="font-bebas text-[70px] leading-none text-white tracking-[2px]">
                                <sup className="text-[28px] align-top inline-block mt-3">₹</sup>
                                {plan.price}
                                <sub className="font-barlow-condensed text-[16px] font-semibold text-white/60">
                                    /mo
                                </sub>
                            </div>

                            <div
                                className={`h-px my-6 ${plan.featured ? "bg-white/25" : "bg-white/[0.12]"
                                    }`}
                            />

                            <ul className="list-none flex flex-col gap-3 mb-8">
                                {plan.features.map((feature) => (
                                    <li
                                        key={feature.text}
                                        className={`text-[15px] flex items-center gap-[10px] ${feature.included
                                                ? plan.featured
                                                    ? "text-white/90"
                                                    : "text-white/70"
                                                : "text-white/30"
                                            }`}
                                    >
                                        <span
                                            className={`font-bold flex-shrink-0 ${feature.included
                                                    ? plan.featured
                                                        ? "text-white"
                                                        : "text-red"
                                                    : "text-white/20"
                                                }`}
                                        >
                                            {feature.included ? "✓" : "✕"}
                                        </span>
                                        {feature.text}
                                    </li>
                                ))}
                            </ul>

                            <button
                                onClick={() => handleGetStarted(plan.name)}
                                className={`block w-full py-[14px] text-center font-barlow-condensed text-[15px] font-bold tracking-[2px] uppercase cursor-pointer transition-all duration-250 border-2 ${plan.featured
                                        ? "bg-white text-red border-white hover:bg-black hover:text-white hover:border-black"
                                        : "bg-transparent text-white border-white/30 hover:bg-red hover:border-red"
                                    }`}
                            >
                                Get Started
                            </button>
                        </motion.div>
                    ))}
                </div>
            </section>

            <EnquiryModal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                planName={selectedPlan}
                onSubmitSuccess={handleSubmitSuccess}
            />

            <AnimatePresence>
                {toastVisible && (
                    <Toast
                        message="Enquiry submitted successfully! We'll contact you soon."
                        show={toastVisible}
                    />
                )}
            </AnimatePresence>
        </>
    );
}
