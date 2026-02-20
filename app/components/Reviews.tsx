"use client";

import { motion } from "framer-motion";

const reviews = [
    {
        stars: 5,
        text: "Radhe Radhe Fitness completely transformed my life. Lost 18kg in 5 months with the Pro plan. The trainers here are incredibly dedicated and the equipment is world-class. Best investment I've ever made.",
        initials: "AK",
        name: "Arjun Karki",
        since: "Member since 2022",
    },
    {
        stars: 5,
        text: "As a working mom, I need efficiency. The HIIT classes are incredible — intense, well-structured, and always led by motivating coaches. The women's locker room is clean and modern. I love this place!",
        initials: "PS",
        name: "Priya Shrestha",
        since: "Member since 2023",
    },
    {
        stars: 5,
        text: "The personal trainers at RRF are next level. My coach Rahul designed a program that took me from zero to competing in my first powerlifting meet. The community vibes are unmatched in Kathmandu.",
        initials: "BT",
        name: "Bikram Tamang",
        since: "Member since 2021",
    },
    {
        stars: 4,
        text: "Joined the Elite plan and the nutrition coaching alone has been worth every rupee. My whole relationship with food changed. Gym is always clean, equipment never broken. Highly recommend.",
        initials: "NR",
        name: "Nisha Rai",
        since: "Member since 2024",
    },
    {
        stars: 5,
        text: "The boxing classes here are a hidden gem. My trainer has 10+ years experience and the sessions are equal parts technique and conditioning. I've become more confident in everything I do.",
        initials: "SM",
        name: "Suraj Magar",
        since: "Member since 2023",
    },
    {
        stars: 5,
        text: "I was intimidated to join a gym for years. The staff at Radhe Radhe made me feel so welcome from day one. No judgement, only support. I'm down 12kg and feeling incredible. This gym changed my life!",
        initials: "KG",
        name: "Kamala Gurung",
        since: "Member since 2024",
    },
];

function StarRating({ count }: { count: number }) {
    return (
        <div className="text-red text-[18px] tracking-[2px] mb-4">
            {Array.from({ length: 5 }, (_, i) => (
                <span key={i}>{i < count ? "★" : "☆"}</span>
            ))}
        </div>
    );
}

export default function Reviews() {
    return (
        <section className="bg-dark-2 py-[100px] px-6 md:px-[60px]" id="reviews">
            <div className="section-label font-barlow-condensed text-[13px] font-bold tracking-[4px] uppercase text-red mb-3 flex items-center gap-3">
                Member Testimonials
            </div>
            <h2 className="font-bebas text-[clamp(40px,6vw,70px)] tracking-[3px] leading-none text-white uppercase">
                What They <span className="text-red">Say</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-[60px]">
                {reviews.map((review, i) => (
                    <motion.div
                        key={review.name}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.6, delay: i * 0.1 }}
                        className="quote-watermark bg-dark-3 p-9 border-l-[3px] border-red relative transition-transform duration-300 hover:-translate-y-1"
                    >
                        <StarRating count={review.stars} />

                        <p className="text-[15px] leading-[1.8] text-white/65 mb-6 italic">
                            {review.text}
                        </p>

                        <div className="flex items-center gap-[14px]">
                            <div className="w-[46px] h-[46px] rounded-full bg-red flex items-center justify-center font-bebas text-[20px] text-white flex-shrink-0">
                                {review.initials}
                            </div>
                            <div>
                                <div className="font-barlow-condensed text-[17px] font-bold tracking-[1px] uppercase">
                                    {review.name}
                                </div>
                                <div className="text-[12px] text-grey tracking-[1px]">
                                    {review.since}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
