"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface EnquiryModalProps {
    isOpen: boolean;
    onClose: () => void;
    planName?: string;
    onSubmitSuccess: () => void;
}

export default function EnquiryModal({
    isOpen,
    onClose,
    planName = "",
    onSubmitSuccess,
}: EnquiryModalProps) {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        plan: planName,
        message: "",
    });

    useEffect(() => {
        setFormData((prev) => ({ ...prev, plan: planName }));
    }, [planName]);

    // Prevent body scroll when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    const handleSubmit = useCallback(
        (e: React.FormEvent) => {
            e.preventDefault();
            onSubmitSuccess();
            onClose();
            setFormData({ name: "", email: "", phone: "", plan: "", message: "" });
        },
        [onClose, onSubmitSuccess]
    );

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="fixed inset-0 z-[2000] flex items-center justify-center p-4 modal-backdrop"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        transition={{ duration: 0.3 }}
                        className="bg-dark-2 border border-white/10 w-full max-w-[480px] p-8 md:p-10 relative"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close button */}
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 text-grey hover:text-white transition-colors bg-transparent border-none cursor-pointer"
                            aria-label="Close modal"
                        >
                            <X size={24} />
                        </button>

                        <h3 className="font-bebas text-[32px] tracking-[2px] text-white mb-1">
                            Get <span className="text-red">Started</span>
                        </h3>
                        <p className="text-[14px] text-white/55 mb-6">
                            Fill in your details and we&apos;ll get back to you shortly.
                        </p>

                        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                            <input
                                type="text"
                                placeholder="Your Name"
                                required
                                value={formData.name}
                                onChange={(e) =>
                                    setFormData({ ...formData, name: e.target.value })
                                }
                                className="bg-dark-3 border border-white/10 text-white px-4 py-3 text-[14px] font-barlow outline-none focus:border-red transition-colors placeholder:text-grey"
                            />
                            <input
                                type="email"
                                placeholder="Email Address"
                                required
                                value={formData.email}
                                onChange={(e) =>
                                    setFormData({ ...formData, email: e.target.value })
                                }
                                className="bg-dark-3 border border-white/10 text-white px-4 py-3 text-[14px] font-barlow outline-none focus:border-red transition-colors placeholder:text-grey"
                            />
                            <input
                                type="tel"
                                placeholder="Phone Number"
                                value={formData.phone}
                                onChange={(e) =>
                                    setFormData({ ...formData, phone: e.target.value })
                                }
                                className="bg-dark-3 border border-white/10 text-white px-4 py-3 text-[14px] font-barlow outline-none focus:border-red transition-colors placeholder:text-grey"
                            />
                            <select
                                value={formData.plan}
                                onChange={(e) =>
                                    setFormData({ ...formData, plan: e.target.value })
                                }
                                className="bg-dark-3 border border-white/10 text-white px-4 py-3 text-[14px] font-barlow outline-none focus:border-red transition-colors appearance-none cursor-pointer"
                            >
                                <option value="">Select Plan</option>
                                <option value="Basic">Basic — ₹1,499/mo</option>
                                <option value="Pro">Pro — ₹2,999/mo</option>
                                <option value="Elite">Elite — ₹4,999/mo</option>
                            </select>
                            <textarea
                                placeholder="Your Message (optional)"
                                rows={3}
                                value={formData.message}
                                onChange={(e) =>
                                    setFormData({ ...formData, message: e.target.value })
                                }
                                className="bg-dark-3 border border-white/10 text-white px-4 py-3 text-[14px] font-barlow outline-none focus:border-red transition-colors resize-none placeholder:text-grey"
                            />
                            <button
                                type="submit"
                                className="bg-red text-white py-[14px] font-barlow-condensed text-[15px] font-bold tracking-[2px] uppercase border-none cursor-pointer transition-all duration-200 hover:bg-red-dark btn-clip-sm mt-2"
                            >
                                Submit Enquiry
                            </button>
                        </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
