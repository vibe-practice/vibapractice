import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaExternalLinkAlt, FaRegFolderOpen, FaRegCommentDots } from 'react-icons/fa';
import ProjectModal from './ProjectModal';

const LinkList = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalData, setModalData] = useState({ title: '', content: '', date: '' });

    const openPortfolioModal = (e) => {
        e.preventDefault();
        setModalData({
            title: 'UI/UX 디자인 & 개발 포트폴리오',
            date: '2023 - 2024 Projects',
            content: `
        <h4>최근 진행한 주요 프로젝트 목록입니다.</h4>
        <ul style="margin-top: 10px; margin-bottom: 20px; padding-left: 20px; list-style-type: disc; display: flex; flex-direction: column; gap: 8px;">
          <li><strong>Y-VISION 브랜드 리뉴얼:</strong> 전체 웹사이트 톤앤매너 재정립 및 반응형 애니메이션 적용</li>
          <li><strong>O2O 플랫폼 하이브리드 UX/UI:</strong> 사용자 여정 지도(User Journey Map) 작성 및 와이어프레임 설계</li>
          <li><strong>사내 관리자 어드민 맞춤 구현:</strong> React와 Tailwind를 활용한 반응형 대시보드 구축 및 성능 40% 최적화</li>
        </ul>
        <p style="margin-top: 10px;">프로젝트 상세 내용 및 기여도는 미팅 시 포트폴리오 원본 문서를 통해 자세히 브리핑해 드립니다.</p>
      `
        });
        setIsModalOpen(true);
    };
    const links = [
        {
            title: 'Y-VISION 공식 웹사이트',
            description: '압도적인 퍼포먼스와 브랜딩을 제공하는 프로페셔널 에이전시',
            url: 'https://y-vision.co.kr',
            icon: <FaExternalLinkAlt />
        },
        {
            title: 'UI/UX 디자인 & 개발 포트폴리오',
            description: '최신 트렌드와 사용자 중심 설계가 접목된 프로젝트 모음',
            url: '#',
            icon: <FaRegFolderOpen />
        },
        {
            title: '비즈니스 협업 제안하기',
            description: '신규 프로젝트 기획 및 디자인/프론트엔드 제작 문의',
            url: 'mailto:help@y-vision.co.kr',
            icon: <FaRegCommentDots />
        }
    ];

    return (
        <section className="w-full py-16 md:py-24 px-6 relative max-w-4xl mx-auto flex flex-col items-center">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className="w-full text-center mb-12 md:mb-16"
            >
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-4 text-pure-white">Connect & Workspace</h2>
                <div className="w-12 h-1 bg-gray-500 mx-auto rounded-full"></div>
            </motion.div>

            <div className="w-full space-y-4 md:space-y-6">
                {links.map((link, index) => (
                    <motion.a
                        href={link.url}
                        target={link.url.startsWith('#') || link.url.startsWith('mailto') ? '_self' : '_blank'}
                        rel="noopener noreferrer"
                        onClick={link.title.includes('포트폴리오') ? openPortfolioModal : undefined}
                        key={index}
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.5, delay: index * 0.15 }}
                        whileTap={{ scale: 0.98 }}
                        className="group flex flex-row items-center justify-between p-6 md:p-8 bg-charcoal/20 backdrop-blur-md rounded-2xl border border-gray-800 hover:border-gray-500 hover:bg-charcoal/40 transition-colors duration-300 shadow-lg cursor-pointer"
                    >
                        <div className="flex flex-col pr-4">
                            <h3 className="text-xl md:text-2xl font-bold text-pure-white mb-2 transition-colors duration-300">
                                {link.title}
                            </h3>
                            <p className="text-sm md:text-base text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                                {link.description}
                            </p>
                        </div>

                        <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center shrink-0 rounded-full bg-jet-black group-hover:bg-pure-white group-hover:text-jet-black transition-colors duration-300 text-gray-400 text-lg shadow-inner shadow-white/5">
                            {link.icon}
                        </div>
                    </motion.a>
                ))}
            </div>

            <ProjectModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={modalData.title}
                date={modalData.date}
                content={modalData.content}
            />
        </section>
    );
};

export default LinkList;
