import React from 'react';
import { motion } from 'framer-motion';
import { FaSearchengin, FaLightbulb, FaPaintBrush, FaCode, FaVial, FaChartLine } from 'react-icons/fa';

const SkillCards = () => {
    const categories = [
        {
            title: '기획 (Planning)',
            description: '본질적인 문제를 파악하고 데이터를 기반으로 최적의 솔루션을 설계합니다.',
            skills: [
                { name: '문제 분석', icon: <FaSearchengin /> },
                { name: '가설 설정', icon: <FaLightbulb /> }
            ]
        },
        {
            title: '제작 (Production)',
            description: '압도적인 시각적 경험과 빈틈없는 엔지니어링으로 아이디어를 현실로 만듭니다.',
            skills: [
                { name: '디자인', icon: <FaPaintBrush /> },
                { name: '개 발', icon: <FaCode /> }
            ]
        },
        {
            title: '최적화 (Optimization)',
            description: '끊임없는 검증을 통해 더 나은 성과를 입증하고 비즈니스를 고도화합니다.',
            skills: [
                { name: '테스트', icon: <FaVial /> },
                { name: '성과 분석', icon: <FaChartLine /> }
            ]
        }
    ];

    return (
        <section className="w-full py-20 md:py-32 px-6 relative max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className="mb-12 md:mb-20 text-center"
            >
                <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Core Competencies</h2>
                <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base">
                    단순한 구현을 넘어, 비즈니스의 성공적인 결과물 도출을 위한 파이프라인 전체를 다룹니다.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {categories.map((category, index) => (
                    <motion.div
                        key={category.title}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.6, delay: index * 0.2 }}
                        className="group relative bg-charcoal/20 backdrop-blur-sm border border-gray-800 rounded-3xl p-8 hover:bg-charcoal/40 hover:border-gray-600 transition-all duration-500 overflow-hidden"
                    >
                        {/* Hover Glow Effect */}
                        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none"></div>

                        <h3 className="text-2xl font-bold mb-4 text-pure-white">{category.title}</h3>
                        <p className="text-gray-400 mb-8 min-h-[60px] leading-relaxed">
                            {category.description}
                        </p>

                        <div className="space-y-4">
                            {category.skills.map((skill, sIdx) => (
                                <div
                                    key={sIdx}
                                    className="flex items-center gap-4 bg-jet-black/50 rounded-2xl p-4 border border-gray-800/50 group-hover:border-gray-700/50 transition-colors"
                                >
                                    <div className="w-12 h-12 rounded-full bg-charcoal/50 flex items-center justify-center text-pure-white text-xl">
                                        {skill.icon}
                                    </div>
                                    <span className="font-medium text-lg tracking-wide">{skill.name}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default SkillCards;
