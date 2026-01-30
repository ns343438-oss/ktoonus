
import React, { useState } from 'react';

const Header = ({ onLoginReq }) => {
    const [searchTerm, setSearchTerm] = useState("");
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const handleMenuClick = (e, item) => {
        e.preventDefault();
        setIsMobileMenuOpen(false); // Close menu on click
        if (item === 'Webtoon') {
            return;
        }
        onLoginReq();
    };

    const handleSearch = (e) => {
        e.preventDefault();
        onLoginReq();
    };

    return (
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
            <div className="max-w-[1200px] mx-auto px-4 h-[60px] flex items-center justify-between">
                {/* Left: Logo & GNB */}
                <div className="flex items-center gap-10">
                    <a href="/" className="flex items-center gap-1.5 group">
                        <span className="text-2xl font-black tracking-tighter text-black group-hover:text-[#22B1ED] transition-colors">
                            KTOON
                        </span>

                    </a>

                    <nav className="hidden md:flex gap-1">
                        {['Webtoon', 'Novel', 'Best Challenge', 'My Library'].map((item, idx) => (
                            <a
                                key={item}
                                href="#"
                                onClick={(e) => handleMenuClick(e, item)}
                                className={`text-[15px] font-bold px-3 py-5 hover:text-[#22B1ED] transition-colors relative group ${item === 'Webtoon' ? 'text-[#22B1ED]' : 'text-gray-800'}`}
                            >
                                {item}
                                {item === 'Webtoon' && (
                                    <span className="absolute bottom-0 left-0 w-full h-[3px] bg-[#22B1ED]"></span>
                                )}
                            </a>
                        ))}
                    </nav>
                </div>

                {/* Right: Search & Mobile Menu Toggle */}
                <div className="flex items-center gap-3">
                    <form onSubmit={handleSearch} className="flex items-center relative">
                        <input
                            type="text"
                            placeholder="Search"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="bg-gray-100 border border-transparent focus:bg-white focus:border-[#22B1ED] outline-none text-sm w-32 sm:w-48 rounded-full px-4 py-1.5 transition-all"
                        />
                        <button type="submit" className="absolute right-3 text-gray-400 text-xs hover:text-[#22B1ED] cursor-pointer">
                            🔍
                        </button>
                    </form>

                    {/* Hamburger Button */}
                    <button
                        className="md:hidden text-2xl text-gray-800 p-1"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? '✕' : '☰'}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 absolute top-[60px] left-0 w-full shadow-lg animate-fadeIn flex flex-col z-40">
                    {['Webtoon', 'Novel', 'Best Challenge', 'My Library'].map((item) => (
                        <a
                            key={item}
                            href="#"
                            onClick={(e) => handleMenuClick(e, item)}
                            className={`p-4 font-bold text-center border-b border-gray-50 hover:bg-gray-50 ${item === 'Webtoon' ? 'text-[#22B1ED]' : 'text-gray-800'}`}
                        >
                            {item}
                        </a>
                    ))}
                </div>
            )}
        </header>
    );
};

export default Header;
