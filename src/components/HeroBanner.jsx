
import React from 'react';
import heroDesktop from '../assets/hero_desktop_high_res.png';
import heroMobile from '../assets/hero_mobile_high_res.png';
import heroIcon from '../assets/hero_icon.png';

const HeroBanner = ({ onLoginReq }) => {
    return (
        <div
            className="relative w-full h-[500px] md:h-[600px] overflow-hidden group cursor-pointer bg-gray-900"
            onClick={onLoginReq}
        >
            {/* Responsive Background Image */}
            <div className="absolute inset-0">
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent z-10 md:bg-gradient-to-r md:from-black/80 md:via-transparent md:to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent z-10 md:hidden"></div>

                <picture>
                    <source media="(min-width: 768px)" srcSet={heroDesktop} />
                    <img
                        src={heroMobile}
                        alt="When I Love You"
                        className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-[2000ms] ease-out"
                    />
                </picture>
            </div>

            {/* Content Overlay */}
            <div className="absolute top-0 left-0 w-full h-full max-w-[1200px] mx-auto px-6 flex flex-col justify-end md:justify-center items-center z-20 pb-16 md:pb-0 font-sans text-center">
                {/* Mobile Icon/Badge */}
                <div className="md:hidden w-16 h-16 rounded-full overflow-hidden border-2 border-white mb-4 shadow-lg">
                    <img src={heroIcon} alt="Icon" className="w-full h-full object-cover" />
                </div>

                <span className="bg-[#FF005C] text-white text-[10px] md:text-xs font-black tracking-widest uppercase px-2 py-1 mb-3 md:mb-4 w-fit inline-block rounded-sm shadow-sm">
                    Original Webtoon
                </span>

                <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-2 md:mb-4 tracking-tighter drop-shadow-2xl leading-none">
                    When I <br /><span className="text-[#FF005C]">Love You</span>
                </h1>

                <p className="text-gray-200 text-sm md:text-xl font-medium w-full max-w-[700px] mb-6 md:mb-8 leading-relaxed drop-shadow-md line-clamp-2 md:line-clamp-none opacity-90">
                    A heartbreaking romance that transcends time. <br className="hidden md:block" />
                    Everything changed the moment our eyes met.
                </p>

                <div className="flex gap-3 md:gap-4">
                    <button
                        onClick={(e) => { e.stopPropagation(); onLoginReq(); }}
                        className="bg-[#FF005C] hover:bg-[#D9004E] text-white px-8 md:px-10 py-3 md:py-4 text-sm md:text-lg rounded-full font-bold transition-all shadow-lg hover:shadow-[#FF005C]/50 transform hover:-translate-y-1 flex items-center gap-2"
                    >
                        <span>Read Now</span>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:h-5 md:w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                    <button
                        onClick={(e) => { e.stopPropagation(); onLoginReq(); }}
                        className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white px-4 md:px-6 py-3 md:py-4 text-sm md:text-lg rounded-full font-bold transition-all"
                    >
                        + My List
                    </button>
                </div>
            </div>
        </div>
    );
};

export default HeroBanner;
