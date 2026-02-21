import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    const sentence = "현재 겪고 계신 문제를\n가장 감각적으로 해결해 드립니다.";

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.04, delayChildren: 0.2 * i },
        }),
    };

    const childVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { type: 'spring', damping: 12, stiffness: 150 }
        },
    };

    return (
        <section className="relative w-full min-h-[90vh] flex flex-col items-center justify-center px-[20px] md:px-6 overflow-hidden">

            {/* Background glowing orb for depth */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] bg-white/[0.03] rounded-full blur-[120px] pointer-events-none"></div>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="z-10 text-center flex flex-col items-center"
            >
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="inline-block px-4 py-1.5 rounded-full border border-gray-800 bg-gray-900/50 backdrop-blur-sm mb-8"
                >
                    <p className="text-gray-400 font-mono tracking-[0.2em] text-xs md:text-sm uppercase whitespace-nowrap">
                        Creative Problem Solver
                    </p>
                </motion.div>

                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.8rem] xl:text-[4.5rem] font-extrabold leading-tight md:leading-snug tracking-tight pb-2 w-full max-w-7xl mx-auto break-keep">
                    {sentence.split('\n').map((line, lineIndex) => (
                        <div key={lineIndex} className="flex flex-wrap justify-center mb-2 md:mb-4">
                            {line.split(' ').map((word, wordIndex, words) => (
                                <span key={`${lineIndex}-${wordIndex}`} className="inline-flex whitespace-nowrap">
                                    {Array.from(word).map((letter, index) => (
                                        <motion.span
                                            key={`${lineIndex}-${wordIndex}-${index}`}
                                            variants={childVariants}
                                            className="inline-block text-transparent bg-clip-text bg-gradient-to-b from-pure-white to-gray-400"
                                        >
                                            {letter}
                                        </motion.span>
                                    ))}
                                    {wordIndex < words.length - 1 && (
                                        <motion.span
                                            variants={childVariants}
                                            className="inline-block"
                                        >
                                            &nbsp;
                                        </motion.span>
                                    )}
                                </span>
                            ))}
                        </div>
                    ))}
                </h1>

                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 96 }}
                    transition={{ duration: 1, delay: 2.2, ease: "easeInOut" }}
                    className="mt-16 w-[1px] bg-gradient-to-b from-gray-500 to-transparent"
                ></motion.div>
            </motion.div>
        </section>
    );
};

export default Hero;
