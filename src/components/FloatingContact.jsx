import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPhoneAlt, FaEnvelope, FaCommentDots, FaTimes } from 'react-icons/fa';

const FloatingContact = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleOpen = () => setIsOpen(!isOpen);

    const contactMethods = [
        { id: 'phone', icon: <FaPhoneAlt />, label: '010-7449-5080', href: 'tel:010-7449-5080' },
        { id: 'email', icon: <FaEnvelope />, label: 'help@y-vision.co.kr', href: 'mailto:help@y-vision.co.kr' }
    ];

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.9 }}
                        transition={{ duration: 0.2 }}
                        className="mb-4 bg-charcoal/90 backdrop-blur-md p-4 rounded-xl shadow-2xl border border-gray-700 max-w-xs w-[250px]"
                    >
                        <h3 className="text-pure-white font-bold mb-3 text-sm tracking-wide">직접 문의하기</h3>
                        <div className="space-y-3">
                            {contactMethods.map((method) => (
                                <a
                                    key={method.id}
                                    href={method.href}
                                    className="flex items-center gap-3 w-full p-2 rounded-lg hover:bg-white/10 transition-colors text-pure-white/80 hover:text-pure-white"
                                >
                                    <div className="w-8 h-8 rounded-full bg-jet-black flex items-center justify-center text-sm">
                                        {method.icon}
                                    </div>
                                    <span className="text-sm font-medium">{method.label}</span>
                                </a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleOpen}
                className="w-14 h-14 rounded-full bg-pure-white text-jet-black flex items-center justify-center shadow-lg shadow-white/10 hover:shadow-white/20 transition-all font-bold text-xl"
                aria-label="Contact options"
            >
                <AnimatePresence mode="wait">
                    {isOpen ? (
                        <motion.div
                            key="close"
                            initial={{ rotate: -90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: 90, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                        >
                            <FaTimes />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="open"
                            initial={{ rotate: 90, opacity: 0 }}
                            animate={{ rotate: 0, opacity: 1 }}
                            exit={{ rotate: -90, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                        >
                            <FaCommentDots />
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.button>
        </div>
    );
};

export default FloatingContact;
