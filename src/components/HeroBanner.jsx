
import React, { useState, useEffect } from 'react';
import heroIcon from '../assets/hero_icon.png';
import { webtoons } from '../data/webtoons';

const HeroBanner = ({ onLoginReq }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState('next'); // 'next' or 'prev'
    const [isHovered, setIsHovered] = useState(false);

    const currentWebtoon = webtoons[currentIndex];

    // Auto-rotation logic
    useEffect(() => {
        if (isHovered) return; // Pause on hover

        const interval = setInterval(() => {
            setDirection('next');
            setCurrentIndex((prev) => (prev === webtoons.length - 1 ? 0 : prev + 1));
        }, 4000); // 4 seconds

        return () => clearInterval(interval);
    }, [isHovered]);

    // Helper to trigger animation by changing key or className
    const handlePrev = (e) => {
        e.stopPropagation();
        setDirection('prev');
        setCurrentIndex((prev) => (prev === 0 ? webtoons.length - 1 : prev - 1));
    };

    const handleNext = (e) => {
        e.stopPropagation();
        setDirection('next');
        setCurrentIndex((prev) => (prev === webtoons.length - 1 ? 0 : prev + 1));
    };

    return (
        <div
            className="relative w-full h-[500px] md:h-[600px] overflow-hidden group cursor-pointer bg-gray-900"
            onClick={onLoginReq}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Background Layer (Desktop Image) */}
            <div className="absolute inset-0">
                <img
                    key={currentWebtoon.id}
                    src={currentWebtoon.thumbnail}
                    alt="Background"
                    className={`w-full h-full object-cover object-center opacity-90 transition-transform duration-[3000ms] ease-out group-hover:scale-105 blur-sm scale-110`}
                    loading="eager"
                    fetchpriority="high"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/90 z-10"></div>
                {/* Added overlay to darken sides for better center focus */}
            </div>

            {/* Navigation Buttons */}
            <button
                onClick={handlePrev}
                className="absolute left-4 md:left-8 top-1/2 transform -translate-y-1/2 z-30 bg-black/20 hover:bg-black/60 text-white p-3 md:p-4 rounded-full backdrop-blur-sm transition-all border border-white/10 hover:scale-110 hidden md:flex items-center justify-center group/btn"
                aria-label="Previous Webtoon"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 md:h-8 md:w-8 group-hover/btn:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
            </button>
            <button
                onClick={handleNext}
                className="absolute right-4 md:right-8 top-1/2 transform -translate-y-1/2 z-30 bg-black/20 hover:bg-black/60 text-white p-3 md:p-4 rounded-full backdrop-blur-sm transition-all border border-white/10 hover:scale-110 hidden md:flex items-center justify-center group/btn"
                aria-label="Next Webtoon"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 md:h-8 md:w-8 group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
            </button>


            {/* Content Overlay (Centered) */}
            <div
                key={currentWebtoon.id} // Re-mount content on change to trigger animation
                className={`absolute top-0 left-0 w-full h-full flex flex-col justify-center items-center z-20 pb-16 md:pb-0 font-sans text-center px-4 ${direction === 'next' ? 'animate-slide-right' : 'animate-slide-left'}`}
            >
                {/* Mobile Icon/Badge */}
                <div className="w-16 h-16 md:w-24 md:h-24 rounded-full overflow-hidden border-2 border-white mb-6 shadow-lg ring-4 ring-black/20 mx-auto">
                    <img src={currentWebtoon.thumbnail} alt="Icon" className="w-full h-full object-cover" />
                </div>

                <span className="bg-[#FF005C] text-white text-[10px] md:text-sm font-black tracking-widest uppercase px-4 py-1 mb-4 w-fit inline-block rounded-full shadow-lg border border-white/10 backdrop-blur-sm">
                    {currentWebtoon.genre}
                </span>

                <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 tracking-tighter drop-shadow-[0_4px_8px_rgba(0,0,0,0.6)] leading-none max-w-4xl mx-auto">
                    {currentWebtoon.title}
                </h1>

                <p className="text-gray-200 text-sm md:text-xl font-medium w-full max-w-2xl mb-10 leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] opacity-90 mx-auto">
                    <span className="font-bold text-white">{currentWebtoon.author}</span>
                    <span className="mx-3 opacity-50">|</span>
                    ★ {currentWebtoon.rating}
                    <span className="mx-3 opacity-50">|</span>
                    ♥ {currentWebtoon.likes}
                </p>

                <div className="flex gap-4 justify-center">
                    <button
                        onClick={(e) => { e.stopPropagation(); onLoginReq(); }}
                        className="bg-[#FF005C] hover:bg-[#D9004E] text-white px-10 py-3 md:px-12 md:py-4 text-base md:text-xl rounded-full font-black transition-all shadow-xl hover:shadow-[#FF005C]/40 transform hover:-translate-y-1 flex items-center gap-2 border-2 border-transparent active:scale-95"
                    >
                        <span>Read Now</span>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                    <button
                        onClick={(e) => { e.stopPropagation(); onLoginReq(); }}
                        className="bg-white/10 hover:bg-white/20 backdrop-blur-md border-2 border-white/30 text-white px-8 py-3 md:px-10 md:py-4 text-base md:text-xl rounded-full font-bold transition-all hover:scale-105 active:scale-95 hover:border-white"
                    >
                        + My List
                    </button>
                </div>
            </div>
        </div>
    );
};

export default HeroBanner;
