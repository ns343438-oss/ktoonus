
import React from 'react';
import WebtoonCard from './WebtoonCard';
import { webtoons } from '../data/webtoons';

const WebtoonList = ({ onCardClick }) => {
    return (
        <section className="max-w-[1200px] mx-auto px-4 py-8">
            {/* List Header */}
            <div className="flex items-end justify-between mb-6 border-b border-gray-200 pb-3">
                <div className="flex items-baseline gap-3">
                    <h2 className="text-2xl font-black text-[#222]">Weekly Hot</h2>
                    <span className="text-sm font-medium text-gray-400">Updates every Monday</span>
                </div>
                <a href="#" className="text-xs font-bold text-gray-400 hover:text-gray-800 transition-colors flex items-center gap-1 group">
                    View All <span className="text-[10px] transform group-hover:translate-x-0.5 transition-transform">→</span>
                </a>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-5 gap-y-10">
                {webtoons.map((webtoon) => (
                    <WebtoonCard
                        key={webtoon.id}
                        webtoon={webtoon}
                        onClick={onCardClick}
                    />
                ))}
            </div>

        </section>
    );
};

export default WebtoonList;
