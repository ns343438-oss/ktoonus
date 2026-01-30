
import React from 'react';

const WebtoonCard = ({ webtoon, onClick }) => {
    return (
        <div onClick={onClick} className="group flex flex-col cursor-pointer transition-all hover:translate-y-[-4px]">
            <div className="relative aspect-[3/4] rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                <img
                    src={webtoon.thumbnail}
                    alt={webtoon.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                    loading="lazy"
                />
                {/* Update Badge */}
                {webtoon.status === 'NEW' && (
                    <div className="absolute top-2 left-2 bg-[#ff005c] text-white text-[9px] font-black px-1.5 py-0.5 rounded-sm shadow-sm z-10">
                        N
                    </div>
                )}
                {webtoon.status === 'UP' && (
                    <div className="absolute top-2 left-2 bg-[#22B1ED] text-white text-[9px] font-black px-1.5 py-0.5 rounded-sm shadow-sm z-10">
                        UP
                    </div>
                )}

                {/* Subtle Gradient Overlay */}
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
                    <span className="text-white text-xs font-bold border border-white/50 bg-black/30 px-3 py-1 rounded-full backdrop-blur-sm hover:bg-white hover:text-black transition-all">
                        Read Now
                    </span>
                </div>
            </div>

            <div className="mt-3 px-0.5">
                <h3 className="font-bold text-[#222] text-[15px] truncate group-hover:text-[#22B1ED] transition-colors leading-tight mb-0.5">
                    {webtoon.title}
                </h3>
                {/* Metadata hidden as per request
                <p className="text-gray-500 text-[13px] truncate font-medium mb-1.5">
                    {webtoon.author}
                </p>
                <div className="flex items-center gap-2 text-[11px] text-gray-400 font-medium border-t border-gray-100 pt-1.5">
                    <div className="flex items-center text-[#ff3b30] font-bold">
                        <span className="mr-0.5">★</span> {webtoon.rating}
                    </div>
                    <span className="w-[1px] h-2.5 bg-gray-300"></span>
                    <span>{webtoon.genre}</span>
                </div>
                */}
            </div>
        </div>
    );
};

export default WebtoonCard;
