
import React, { useState } from 'react';
import Header from './components/Header';
import WebtoonList from './components/WebtoonList';
import Footer from './components/Footer';
import LoginModal from './components/LoginModal';
import HeroBanner from './components/HeroBanner';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleLoginReq = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-white selection:bg-[#22B1ED] selection:text-white">
      <Header onLoginReq={handleLoginReq} />

      {/* Improved Hero Section */}
      <HeroBanner onLoginReq={handleLoginReq} />

      <main className="flex-grow pt-10 pb-20 bg-white">
        <WebtoonList onCardClick={handleLoginReq} />

        {/* Genre Tabs */}
        <div className="max-w-[1200px] mx-auto px-4 mt-12 pb-12 border-t border-gray-100 pt-12">
          <h3 className="text-xl font-black mb-6">Explore by Genre</h3>
          <div className="flex flex-wrap gap-3">
            {['Romance', 'Fantasy', 'Action', 'Drama', 'Thriller', 'Slice of Life', 'Comedy', 'Sci-Fi'].map(genre => (
              <span
                onClick={handleLoginReq}
                className="px-5 py-2 rounded-full border border-gray-200 text-sm font-bold text-gray-600 hover:border-[#22B1ED] hover:text-[#22B1ED] cursor-pointer transition-all hover:bg-blue-50"
                key={genre}
              >
                {genre}
              </span>
            ))}
          </div>
        </div>
      </main>

      <Footer />

      {/* Global Login Modal */}
      <LoginModal isOpen={isModalOpen} onClose={handleCloseModal} />

    </div>
  );
}

export default App;
