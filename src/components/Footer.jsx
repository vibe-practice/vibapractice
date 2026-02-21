import React from 'react';

const Footer = () => {
    return (
        <footer className="w-full py-10 px-6 mt-20 border-t border-gray-800 bg-jet-black flex flex-col items-center justify-center relative z-10">
            <div className="flex flex-col items-center opacity-70 hover:opacity-100 transition-opacity">
                <h4 className="text-xl font-bold tracking-widest mb-2">Y-VISION</h4>
                <p className="text-sm text-gray-400 mb-6 font-light">
                    문제 해결사 윤진수 (Yoon Jin-soo)
                </p>
                <div className="text-xs text-gray-500 font-light tracking-wide">
                    © {new Date().getFullYear()} Y-VISION. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
