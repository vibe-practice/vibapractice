import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes } from 'react-icons/fa';

const ProjectModal = ({ isOpen, onClose, title, content, date }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-[60] bg-jet-black/80 backdrop-blur-sm"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 30 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 30 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                        className="fixed inset-0 m-auto z-[70] w-[90%] max-w-2xl h-fit max-h-[85vh] bg-[#1a1a1a] rounded-2xl border border-gray-700 shadow-2xl overflow-hidden flex flex-col"
                    >
                        <div className="flex justify-between items-center p-6 border-b border-gray-800 bg-black/20">
                            <h3 className="text-xl md:text-2xl font-bold text-pure-white truncate pr-4">{title}</h3>
                            <button
                                onClick={onClose}
                                className="text-gray-400 hover:text-white transition-colors p-2 bg-gray-800/50 rounded-full"
                            >
                                <FaTimes size={18} />
                            </button>
                        </div>

                        <div className="p-6 md:p-8 overflow-y-auto font-light text-gray-300 leading-relaxed max-h-[calc(85vh-140px)]">
                            {date && <p className="text-sm text-gray-500 mb-6 font-mono">{date}</p>}
                            <div
                                className="prose prose-invert max-w-none"
                                dangerouslySetInnerHTML={{ __html: content }}
                            />
                        </div>

                        <div className="p-4 border-t border-gray-800 bg-black/20 flex justify-end">
                            <button
                                onClick={onClose}
                                className="px-6 py-2.5 bg-pure-white text-jet-black font-bold rounded-xl hover:bg-gray-200 transition-colors shadow-lg shadow-white/10"
                            >
                                닫기
                            </button>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default ProjectModal;
