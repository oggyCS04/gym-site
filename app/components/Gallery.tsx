"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Lightbox from "./Lightbox";

const galleryImages = [
    {
        src: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900&q=80",
        alt: "Gym Floor",
    },
    {
        src: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=600&q=80",
        alt: "Weight Room",
    },
    {
        src: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80",
        alt: "Cardio Zone",
    },
    {
        src: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=900&q=80",
        alt: "Boxing Studio",
    },
    {
        src: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80",
        alt: "Personal Training",
    },
];

// Grid position classes
const gridClasses = [
    "col-span-2 row-span-2",  // item 1: 2x2
    "",                         // item 2: 1x1
    "",                         // item 3: 1x1
    "col-span-2",              // item 4: 2x1
    "",                         // item 5: 1x1
];

// Mobile grid classes
const mobileGridClasses = [
    "col-span-2",  // item 1: full width on mobile (2-col grid)
    "",
    "",
    "",
    "",
];

export default function Gallery() {
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [currentIndex, setCurrentIndex] = useState(0);

    const openLightbox = useCallback((index: number) => {
        setCurrentIndex(index);
        setLightboxOpen(true);
    }, []);

    const handlePrev = useCallback(() => {
        setCurrentIndex((prev) =>
            prev === 0 ? galleryImages.length - 1 : prev - 1
        );
    }, []);

    const handleNext = useCallback(() => {
        setCurrentIndex((prev) =>
            prev === galleryImages.length - 1 ? 0 : prev + 1
        );
    }, []);

    return (
        <>
            <section className="bg-black py-[100px] px-6 md:px-[60px]" id="gallery">
                <div className="section-label font-barlow-condensed text-[13px] font-bold tracking-[4px] uppercase text-red mb-3 flex items-center gap-3">
                    Inside Our Facility
                </div>
                <h2 className="font-bebas text-[clamp(40px,6vw,70px)] tracking-[3px] leading-none text-white uppercase">
                    Gym <span className="text-red">Gallery</span>
                </h2>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-1 mt-[60px]" style={{ gridAutoRows: "220px" }}>
                    {galleryImages.map((img, i) => (
                        <motion.div
                            key={img.alt}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.1 }}
                            transition={{ duration: 0.6, delay: i * 0.1 }}
                            className={`gallery-overlay relative overflow-hidden cursor-pointer ${
                                // Use different classes for desktop vs mobile
                                gridClasses[i]
                                } ${mobileGridClasses[i] ? `max-lg:${mobileGridClasses[i]}` : ""}`}
                            onClick={() => openLightbox(i)}
                        >
                            <Image
                                src={img.src}
                                alt={img.alt}
                                fill
                                className="object-cover transition-all duration-500 ease-out hover:scale-[1.07]"
                                style={{ filter: "grayscale(15%) brightness(0.85)" }}
                                sizes="(max-width: 768px) 50vw, 25vw"
                                loading="lazy"
                                onMouseEnter={(e) => {
                                    const target = e.currentTarget;
                                    target.style.filter = "grayscale(0%) brightness(1)";
                                    target.style.transform = "scale(1.07)";
                                }}
                                onMouseLeave={(e) => {
                                    const target = e.currentTarget;
                                    target.style.filter = "grayscale(15%) brightness(0.85)";
                                    target.style.transform = "scale(1)";
                                }}
                            />
                        </motion.div>
                    ))}
                </div>
            </section>

            <Lightbox
                images={galleryImages}
                currentIndex={currentIndex}
                isOpen={lightboxOpen}
                onClose={() => setLightboxOpen(false)}
                onPrev={handlePrev}
                onNext={handleNext}
            />
        </>
    );
}
