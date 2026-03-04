import React from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaEnvelope } from 'react-icons/fa';

export default function FloatingContact() {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 0.5, type: 'spring' }}
            className="fixed bottom-6 right-6 z-50 flex flex-col space-y-4"
        >
            <a
                href="mailto:abuobaidakopaganj@gmail.com"
                className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-blue-600 hover:scale-110 transition-all border border-white/10"
                title="Email Me"
            >
                <FaEnvelope size={20} />
            </a>
            <a
                href="https://wa.me/917800260625"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:bg-green-400 hover:scale-110 transition-all border border-green-400/30"
                title="WhatsApp Me"
            >
                <FaWhatsapp size={24} />
            </a>
        </motion.div>
    );
}
