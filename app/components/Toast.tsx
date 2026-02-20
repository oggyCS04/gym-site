"use client";

import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

interface ToastProps {
    message: string;
    show: boolean;
}

export default function Toast({ message, show }: ToastProps) {
    if (!show) return null;

    return (
        <motion.div
            initial={{ opacity: 0, x: 60, y: 0 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            exit={{ opacity: 0, x: 60 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="fixed bottom-6 right-6 z-[3000] bg-dark-3 border border-white/10 px-6 py-4 flex items-center gap-3 shadow-2xl"
        >
            <CheckCircle size={22} className="text-green-500 flex-shrink-0" />
            <span className="text-white text-[14px] font-semibold">{message}</span>
        </motion.div>
    );
}
