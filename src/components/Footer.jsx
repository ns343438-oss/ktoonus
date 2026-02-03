
import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-100 py-10 mt-0">
            <div className="max-w-[1200px] mx-auto px-4">
                {/* Top: Links */}
                <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-[13px] text-gray-500 font-bold mb-6">
                    <a href="https://www.millie.town/" target="_blank" rel="noopener noreferrer" className="hover:text-black transition-colors">About KTOON</a>
                    <a href="#" className="hover:text-black transition-colors">Terms of Use</a>
                    <a href="#" className="hover:text-black transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-black transition-colors text-gray-800">Youth Protection Policy</a>
                    <a href="#" className="hover:text-black transition-colors">Partnership Inquiry</a>
                </div>

                {/* Middle: Info */}
                <div className="text-center text-[11px] text-gray-400 leading-relaxed mb-6">
                    <p className="mb-1">
                        <span className="font-bold">KT Millie's Library Co., Ltd.</span>
                        <span className="mx-2">|</span>
                        Creating a world of reading for everyone.
                    </p>
                    <p>
                        Download the app for better experience:
                        <a href="#" className="ml-1 hover:text-[#22B1ED] underline decoration-gray-300">Google Play</a>
                        <span className="mx-1">/</span>
                        <a href="#" className="hover:text-[#22B1ED] underline decoration-gray-300">App Store</a>
                    </p>
                </div>

                {/* Bottom: Copyright */}
                <div className="text-center border-t border-gray-50 pt-6">
                    <h3 className="text-xl font-black text-gray-300 mb-2 tracking-tighter">KTOON</h3>
                    <p className="text-[10px] text-gray-300">
                        © KT Millie's Library Co., Ltd. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
